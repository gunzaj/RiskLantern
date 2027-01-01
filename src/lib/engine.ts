import { THREATS } from '../content/threats'
import { RECS } from '../content/recommendations'
import { QUESTIONS } from '../content/questions'
import { relevantAnswers } from './questions'
import { isActionDone } from './progress'
import { protectionStates } from './protections'
import { localizeRec, localizeThreat } from '../i18n/content'
import { getLocale, t, type Locale } from '../i18n'
import type { ActionBadge, Answers, Flags, MilestoneId, PlanResult, PlannedAction, Rec, ScoredThreat, WorryCheck } from './types'

export function computeFlags(answers: Answers): Flags {
  const flags: Flags = new Set()
  for (const [questionId, values] of Object.entries(relevantAnswers(answers))) {
    const question = QUESTIONS.find((q) => q.id === questionId)
    if (!question) continue
    for (const v of values) {
      const option = question.options.find((o) => o.value === v)
      for (const flag of option?.flags ?? []) flags.add(flag)
    }
  }
  return flags
}

export function computeTier(f: Flags): 0 | 1 | 2 {
  const crypto = f.has('crypto.medium') || f.has('crypto.large')
  const investBig = f.has('invest.medium') || f.has('invest.large')
  if (f.has('risk.profession')) return 2
  if (f.has('public.yes') && (crypto || f.has('invest.large'))) return 2
  if (
    crypto ||
    investBig ||
    f.has('money.broker') ||
    f.has('money.retirement') ||
    f.has('public.somewhat') ||
    f.has('public.yes') ||
    f.has('travel.often') ||
    f.has('incident.simswap') ||
    f.has('incident.hack')
  )
    return 1
  return 0
}

// Short names for the three levels, in order, for UI scales.
export const tierLevels = (locale: Locale = getLocale()): readonly [string, string, string] => [
  t('tier.level.0', undefined, locale),
  t('tier.level.1', undefined, locale),
  t('tier.level.2', undefined, locale),
]

// What computeTier looks at, in plain words for the plan page.
export const tierBasis = (locale: Locale = getLocale()): string => t('tier.basis', undefined, locale)

export const tierSummaries = (locale: Locale = getLocale()): [string, string, string] => [
  t('tier.0.summary', undefined, locale),
  t('tier.1.summary', undefined, locale),
  t('tier.2.summary', undefined, locale),
]

const tierName = (tier: 0 | 1 | 2, locale: Locale): string =>
  t('tier.name', { n: tier, level: tierLevels(locale)[tier] }, locale)

export function computePersonas(f: Flags, locale: Locale = getLocale()): string[] {
  const p: string[] = []
  const add = (key: Parameters<typeof t>[0]) => p.push(t(key, undefined, locale))
  if (f.has('crypto.small')) add('persona.casual')
  if (f.has('crypto.medium')) add('persona.serious')
  if (f.has('crypto.large')) add('persona.high')
  if (f.has('money.broker') || f.has('invest.medium') || f.has('invest.large')) add('persona.investor')
  else if (f.has('money.bank')) add('persona.saver')
  if (f.has('money.retirement')) add('persona.retirement')
  if (f.has('public.yes')) add('persona.public')
  else if (f.has('public.somewhat')) add('persona.semi')
  if (f.has('risk.profession')) add('persona.risk')
  if (f.has('travel.often')) add('persona.traveler')
  if (f.has('family.yes')) add('persona.family')
  if (p.length === 0) add('persona.everyday')
  return p
}

export function scoreThreats(f: Flags, locale: Locale = getLocale()): ScoredThreat[] {
  return THREATS.map((raw) => {
    const threat = localizeThreat(raw, locale)
    const likelihood = threat.likelihood(f)
    const impact = threat.impact(f)
    return { threat, likelihood, impact, score: likelihood * impact }
  }).sort((a, b) => b.score - a.score)
}

function recScore(rec: Rec, threats: ScoredThreat[]): number {
  let risk = 0
  for (const t of rec.threats) {
    const scored = threats.find((s) => s.threat.id === t)
    if (scored) risk += scored.score * rec.reduction
  }
  return risk / rec.effort
}

// Points reflect two things, independent of the user's profile:
// how much work an action takes (effort tier) and how much protection it adds
// (modeled risk reduction). A finished plan always sums to exactly 1000.
function recValue(rec: Rec): number {
  return 2 * rec.effort + 8 * rec.reduction
}

// Milestones by real duration, and the labels mean what they say:
//   Do today   up to four tasks of 15 minutes or less
//   This week  every other task of an hour or less
//   Later      only tasks longer than an hour, plus tasks that wait on one
// There is no cap on "This week": a five-minute task never spills into
// "Later: longer jobs" just because the week looked full.
const TODAY_MAX_MINUTES = 15
const WEEK_MAX_MINUTES = 60
const TODAY_CAP = 4

const bucketByLength = (minutes: number): MilestoneId =>
  minutes <= TODAY_MAX_MINUTES ? 'today' : minutes <= WEEK_MAX_MINUTES ? 'week' : 'later'

// Sets each action's bucket. `actions` come best-ranked first, which decides
// who gets the four "Do today" places.
function assignMilestones(actions: PlannedAction[]): void {
  const order: MilestoneId[] = ['today', 'week', 'later']
  const byId = new Map(actions.map((a) => [a.id, a]))
  const planned = (a: PlannedAction) => (a.requires ?? []).flatMap((r) => byId.get(r) ?? [])

  // A task cannot be done before what it builds on, so it never sits in an
  // earlier bucket than its requirement: a ten-minute check on a hardware
  // wallet does not belong under "Do today" while buying the wallet is under
  // "Later". Chains are short; a pass per action is enough to settle them.
  const holdBack = () => {
    for (let pass = 0; pass < actions.length; pass++) {
      let moved = false
      for (const a of actions) {
        for (const required of planned(a)) {
          if (order.indexOf(required.milestone) > order.indexOf(a.milestone)) {
            a.milestone = required.milestone
            moved = true
          }
        }
      }
      if (!moved) return
    }
  }

  for (const a of actions) a.milestone = bucketByLength(a.minutes)
  holdBack()

  // Four places under "Do today", best-ranked first. A task only takes one
  // once everything it builds on has one too.
  const quick = actions.filter((a) => a.milestone === 'today')
  const today = new Set<string>()
  for (let pass = 0; pass <= quick.length; pass++) {
    const before = today.size
    for (const a of quick) {
      if (today.size >= TODAY_CAP) break
      if (!today.has(a.id) && planned(a).every((r) => today.has(r.id))) today.add(a.id)
    }
    if (today.size === before) break
  }
  for (const a of quick) if (!today.has(a.id)) a.milestone = 'week'

  // A short task under "Later" says what it is waiting for.
  for (const a of actions) {
    if (a.milestone !== 'later' || a.minutes > WEEK_MAX_MINUTES) continue
    const waits = planned(a).filter((r) => r.milestone === 'later').map((r) => r.id)
    if (waits.length > 0) a.waitsFor = waits
  }
}

export const MAX_ACTIONS = 12
// Someone at the everyday risk level starts with a shorter list they can
// actually finish. Every level can open the remaining steps as optional extras.
const SHORT_PLAN = 8
// How many of the ranked risks the plan page shows, and so how many must
// each have an answer in the plan.
export const TOP_RISKS = 5

// Classifications, computed per plan so they always reflect the user's own
// list: one foundation marker each, one value champion, one shield champion,
// and the single least-effort item.
function assignBadges(selected: Rec[], scores: number[]): Map<string, ActionBadge[]> {
  const badges = new Map<string, ActionBadge[]>()
  if (selected.length === 0) return badges
  const add = (rec: Rec, badge: ActionBadge) => {
    const list = badges.get(rec.id) ?? []
    list.push(badge)
    badges.set(rec.id, list)
  }

  selected.forEach((rec) => {
    if (rec.foundation) add(rec, 'do-first')
  })

  const bestValueIdx = scores.indexOf(Math.max(...scores))
  add(selected[bestValueIdx], 'best-value')

  // recScore is risk/effort, so absolute risk reduction is score * effort.
  const absoluteRisk = selected.map((rec, i) => scores[i] * rec.effort)
  const biggestShieldIdx = absoluteRisk.indexOf(Math.max(...absoluteRisk))
  if (biggestShieldIdx !== bestValueIdx) add(selected[biggestShieldIdx], 'biggest-shield')

  const easiest = [...selected].sort(
    (a, b) =>
      a.effort - b.effort || a.minutes - b.minutes || (a.subtasks?.length ?? 0) - (b.subtasks?.length ?? 0),
  )[0]
  add(easiest, 'easiest')

  return badges
}

// Each worry maps to the threat it is really about. A worry is answered, not
// swallowed: the user is told where that threat actually ranks for them.
const WORRY_TO_THREAT: Record<string, { threatId: string; label: Parameters<typeof t>[0] }> = {
  'worry.phishing': { threatId: 'phishing', label: 'worry.phishing' },
  'worry.hacking': { threatId: 'password-reuse', label: 'worry.hacking' },
  'worry.banktakeover': { threatId: 'money-takeover', label: 'worry.banktakeover' },
  'worry.investscam': { threatId: 'investment-scams', label: 'worry.investscam' },
  'worry.identity': { threatId: 'identity-theft', label: 'worry.identity' },
  'worry.simswap': { threatId: 'sim-swap', label: 'worry.simswap' },
  'worry.malware': { threatId: 'malware', label: 'worry.malware' },
  'worry.theft': { threatId: 'physical-theft', label: 'worry.theft' },
  'worry.coercion': { threatId: 'coercion', label: 'worry.coercion' },
  'worry.loss': { threatId: 'loss', label: 'worry.loss' },
  'worry.dataloss': { threatId: 'data-loss', label: 'worry.dataloss' },
  'worry.vendor': { threatId: 'supply-chain', label: 'worry.vendor' },
  'worry.privacy': { threatId: 'targeting', label: 'worry.privacy' },
}

/** Answer the user's worries with the real ranking. "Not sure" is not a worry to
 *  check - it is a request to be shown what matters, which the ranked list already
 *  does. */
export function checkWorries(
  f: Flags,
  threats: ScoredThreat[],
  locale: Locale = getLocale(),
): WorryCheck[] {
  const checks: WorryCheck[] = []
  for (const [flag, meta] of Object.entries(WORRY_TO_THREAT)) {
    if (!f.has(flag)) continue
    const rank = threats.findIndex((t) => t.threat.id === meta.threatId)
    if (rank === -1) continue
    const total = threats.length
    // Top 3 = one of your real biggest risks. Bottom half = lower than most people assume.
    const verdict: WorryCheck['verdict'] =
      rank < 3 ? 'high' : rank < Math.ceil(total / 2) ? 'mid' : 'low'
    checks.push({
      worryId: flag,
      label: t(meta.label, undefined, locale),
      threatId: meta.threatId,
      threatName: threats[rank].threat.name,
      rank: rank + 1,
      total,
      verdict,
    })
  }
  // Most worrying first: the things that ARE big risks lead.
  return checks.sort((a, b) => a.rank - b.rank)
}

interface Scored {
  rec: Rec
  s: number
}

export interface BuildOptions {
  /** Kept for callers that ask for the longer list: extras are always computed. */
  full?: boolean
  /** Progress so far. A finished task whose habit the answers now confirm
   *  stays in the plan as done instead of vanishing with its points. */
  done?: Record<string, boolean>
  /** What the user says today, when the plan is built from earlier answers
   *  (see lib/update.ts). Only the optional extra steps follow these. */
  current?: Answers
}

const isRecDone = (rec: Rec, done: Record<string, boolean>) =>
  rec.subtasks?.length ? rec.subtasks.every((_s, i) => done[`${rec.id}:${i}`]) : !!done[rec.id]

const fits = (rec: Rec, f: Flags, tier: number) =>
  !rec.urgent &&
  (rec.minTier === undefined || tier >= rec.minTier) &&
  (!rec.show || rec.show(f)) &&
  !rec.hide?.(f)

// The opening line of the plan. A worry is never mocked and no risk is called
// impossible: the line only says where the worry really ranks.
function buildReveal(f: Flags, threats: ScoredThreat[], worries: WorryCheck[]): PlanResult['reveal'] {
  const risk = threats[0]?.threat.name ?? ''
  if (worries.length === 0 || f.has('worry.unsure')) return { kind: 'top', risk }
  const match = worries.find((w) => w.rank === 1)
  if (match) return { kind: 'match', risk, worry: match.label }
  // The most surprising comparison: the worry that ranks furthest from the top.
  const far = worries[worries.length - 1]
  return { kind: 'differs', risk, worry: far.label, rank: far.rank, total: far.total }
}

export function buildPlan(
  answers: Answers,
  locale: Locale = getLocale(),
  opts: BuildOptions = {},
): PlanResult {
  const f = computeFlags(answers)
  const tier = computeTier(f)
  const threats = scoreThreats(f, locale)
  const done = opts.done ?? {}

  const urgentActions: PlannedAction[] = RECS.filter((rec) => {
    if (!rec.urgent) return false
    if (rec.show && !rec.show(f)) return false
    if (rec.hide && rec.hide(f)) return false
    return true
  }).map((rec) => ({
    ...localizeRec(rec, locale),
    milestone: 'today' as MilestoneId,
    points: 0,
    badges: [],
  }))

  // A finished task whose habit the answers confirm ("I use a password manager
  // for everything") would normally drop out, and take its points with it.
  // It stays, as done.
  const sticky = new Set(
    RECS.filter((rec) => !rec.urgent && !fits(rec, f, tier) && !!rec.habit?.inPlace(f) && isRecDone(rec, done)).map(
      (rec) => rec.id,
    ),
  )
  const ranked: Scored[] = RECS.filter((rec) => fits(rec, f, tier) || sticky.has(rec.id))
    .map((rec) => ({ rec, s: recScore(rec, threats) }))
    .sort((a, b) => b.s - a.s)

  // Dangerous answers come first: their task is placed before ranking starts.
  const mandatory = ranked.filter(({ rec }) => rec.mandatory?.(f)).map(({ rec }) => rec.id)
  const short = tier === 0
  // A shorter list must not lose a foundation ("back up your phone").
  const foundations = short ? ranked.filter(({ rec }) => rec.foundation).map(({ rec }) => rec.id) : []
  const topRisks = threats.slice(0, TOP_RISKS).map((t) => t.threat.id)
  const top = selectCore(ranked, short ? SHORT_PLAN : MAX_ACTIONS, [...mandatory, ...sticky, ...foundations], topRisks)

  // What the plan leaves out on purpose, so the page can say so: things the
  // answers show are already in place, and things this risk level does not need.
  const tierOk = (rec: Rec) => rec.minTier === undefined || tier >= rec.minTier
  const note = (rec: Rec) => ({ id: rec.id, title: localizeRec(rec, locale).title })
  const covered = RECS.filter((rec) => !rec.urgent && tierOk(rec) && !!rec.hide?.(f) && !sticky.has(rec.id)).map(note)
  const skipped = RECS.filter(
    (rec) => !rec.urgent && !tierOk(rec) && (!rec.show || rec.show(f)) && !rec.hide?.(f),
  ).map(note)
  const selected = top.map(({ rec }) => rec)
  const values = selected.map((rec) => recValue(rec))
  const sumValues = values.reduce((a, b) => a + b, 0)
  // Guard against an empty plan (all recs filtered out): no actions, no crash.
  const points = sumValues > 0 ? values.map((v) => Math.max(10, Math.round((v / sumValues) * 1000))) : []
  if (points.length > 0) {
    const drift = 1000 - points.reduce((a, b) => a + b, 0)
    if (drift !== 0) {
      const biggest = points.indexOf(Math.max(...points))
      points[biggest] = Math.max(1, points[biggest] + drift)
    }
  }

  const badgeMap = assignBadges(selected, top.map(({ s }) => s))
  const mandatoryIds = new Set(mandatory)
  const actions: PlannedAction[] = selected.map((rec, i) => ({
    ...localizeRec(rec, locale),
    milestone: 'week' as MilestoneId,
    points: points[i],
    badges: badgeMap.get(rec.id) ?? [],
    ...(mandatoryIds.has(rec.id) ? { isRequired: true } : {}),
  }))
  assignMilestones(actions)

  // Within each bucket, shortest first - so "Do today" opens with the genuinely
  // quickest win and the reader builds momentum. Points are unaffected.
  const order: Record<MilestoneId, number> = { today: 0, week: 1, later: 2 }
  actions.sort(
    (a, b) =>
      order[a.milestone] - order[b.milestone] || a.minutes - b.minutes,
  )

  // Dependencies last: within each bucket, requirements come before the tasks
  // that need them.
  const ordered = orderDependencies(actions)

  // Everything else that applies, best first: optional, and worth no points,
  // so opening it never changes the score. These follow today's answers, so a
  // step that only makes sense once a habit is in place can still be found.
  const fNow = opts.current ? computeFlags(opts.current) : f
  const tierNow = opts.current ? computeTier(fNow) : tier
  const inPlan = new Set(selected.map((rec) => rec.id))
  const extraRecs = RECS.filter((rec) => !inPlan.has(rec.id) && fits(rec, fNow, tierNow))
  const threatsNow = opts.current ? scoreThreats(fNow, locale) : threats
  const extras: PlannedAction[] = extraRecs
    .map((rec) => ({ rec, s: recScore(rec, threatsNow) }))
    .sort((a, b) => b.s - a.s)
    .map(({ rec }) => ({
      ...localizeRec(rec, locale),
      milestone: bucketByLength(rec.minutes),
      points: 0,
      badges: [],
      optional: true,
    }))

  const finishedInPlan = new Set(selected.filter((rec) => isRecDone(rec, done)).map((rec) => rec.id))
  const worries = checkWorries(f, threats, locale)

  // A top risk with nothing in the plan against it: say why.
  const noStep: PlanResult['noStep'] = {}
  for (const id of topRisks) {
    if (selected.some((rec) => rec.threats.includes(id))) continue
    const aboveLevel = RECS.some(
      (rec) => !rec.urgent && rec.threats.includes(id) && !tierOk(rec) && (!rec.show || rec.show(f)) && !rec.hide?.(f),
    )
    noStep[id] = aboveLevel ? 'level' : 'none'
  }

  // The VPN line is left out for people who are targeted or often on unknown
  // networks abroad: for them a VPN can be worth having.
  const skipAdvice: PlanResult['skipAdvice'] =
    tier === 2 || f.has('travel.often') ? ['antivirus', 'rotate'] : ['antivirus', 'vpn', 'rotate']

  return {
    tier,
    tierName: tierName(tier, locale),
    tierSummary: tierSummaries(locale)[tier],
    personas: computePersonas(f, locale),
    threats,
    actions: ordered,
    urgentActions,
    worries,
    covered,
    skipped,
    moreCount: extras.length,
    extras,
    protections: protectionStates(f, finishedInPlan),
    skipAdvice,
    reveal: buildReveal(f, threats, worries),
    seedFollowUp:
      (f.has('seed.typed') || f.has('seed.unsure')) &&
      !['seedtyped.hotapp', 'seedtyped.hwdevice', 'seedtyped.exposed', 'seedtyped.unsure'].some((k) => f.has(k)),
    noStep,
  }
}

// Picks the plan: forced tasks first (dangerous answers, finished habits,
// foundations on a short list), then the best-ranked up to the limit, then one
// more pass so that every top risk has at least one task against it whenever
// a task that fits this user exists.
//
// A task never enters without what it builds on: "check the address on your
// hardware wallet" is no use without "get a hardware wallet" next to it. A
// requirement that was filtered out earlier is one the user already meets,
// so it does not count.
function selectCore(ranked: Scored[], cap: number, forcedIds: string[], topRisks: string[]): Scored[] {
  const byId = new Map(ranked.map((x) => [x.rec.id, x]))
  const withRequirements = (id: string, seen = new Set<string>()): Set<string> => {
    if (seen.has(id) || !byId.has(id)) return seen
    seen.add(id)
    for (const r of byId.get(id)!.rec.requires ?? []) withRequirements(r, seen)
    return seen
  }
  const forced = new Set<string>()
  for (const id of forcedIds) withRequirements(id).forEach((x) => forced.add(x))

  const pick = (): Scored[] => {
    const head = ranked.filter(({ rec }) => forced.has(rec.id))
    const dropped = new Set<string>()
    for (;;) {
      const tail = ranked
        .filter(({ rec }) => !forced.has(rec.id) && !dropped.has(rec.id))
        .slice(0, Math.max(0, cap - head.length))
      const ids = new Set([...head, ...tail].map(({ rec }) => rec.id))
      const orphan = tail.find(({ rec }) => (rec.requires ?? []).some((r) => byId.has(r) && !ids.has(r)))
      if (!orphan) return ranked.filter(({ rec }) => ids.has(rec.id))
      dropped.add(orphan.rec.id)
    }
  }

  const tried = new Set<string>()
  for (;;) {
    const picked = pick()
    const open = topRisks.find((t) => !tried.has(t) && !picked.some(({ rec }) => rec.threats.includes(t)))
    if (!open) return picked
    tried.add(open)
    // The best-ranked task against this risk that still fits under the limit.
    for (const { rec } of ranked) {
      if (!rec.threats.includes(open)) continue
      const extra = [...withRequirements(rec.id)].filter((id) => !forced.has(id))
      if (forced.size + extra.length > cap) continue
      extra.forEach((id) => forced.add(id))
      break
    }
  }
}

// Stable topological pass per milestone bucket. Requirements that are not in
// the plan count as satisfied here.
function orderDependencies(actions: PlannedAction[]): PlannedAction[] {
  const result: PlannedAction[] = []
  for (const m of ['today', 'week', 'later'] as const) {
    const bucket = actions.filter((a) => a.milestone === m)
    const inBucket = new Set(bucket.map((a) => a.id))
    const placed = new Set<string>()
    const remaining = [...bucket]
    while (remaining.length > 0) {
      const idx = remaining.findIndex((a) =>
        (a.requires ?? []).every((r) => !inBucket.has(r) || placed.has(r)),
      )
      // Cycle safety: if nothing qualifies, keep original relative order.
      const [next] = remaining.splice(idx === -1 ? 0 : idx, 1)
      placed.add(next.id)
      result.push(next)
    }
  }
  return result
}

// Requirements of an action that are in this plan but not done yet.
export function unmetRequires(
  action: PlannedAction,
  actions: PlannedAction[],
  done: Record<string, boolean>,
): PlannedAction[] {
  const byId = new Map(actions.map((a) => [a.id, a]))
  return (action.requires ?? [])
    .flatMap((r) => {
      const required = byId.get(r)
      return required && !isActionDone(required, done) ? [required] : []
    })
}

/** Every step the plan page can open for the saved plan: the plan itself
 *  plus the optional extras. Empty without a plan. */
export function savedPlanSteps(
  saved: { answers: Answers; basis: Answers; done: Record<string, boolean> },
  locale: Locale = getLocale(),
): PlannedAction[] {
  if (Object.keys(saved.answers).length === 0) return []
  const plan = buildPlan(saved.basis, locale, { done: saved.done, current: saved.answers })
  return [...plan.actions, ...plan.extras]
}

/** Every incident guide, localized. The "Hacked?" page lists them all, so they
 *  can be reached at any time and without a plan. */
export function getAllUrgentActions(locale: Locale = getLocale()): PlannedAction[] {
  return RECS.filter((rec) => rec.urgent).map((rec) => ({
    ...localizeRec(rec, locale),
    milestone: 'today' as MilestoneId,
    points: 0,
    badges: [],
  }))
}
