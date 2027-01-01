import { THREATS } from '../content/threats'
import { RECS } from '../content/recommendations'
import { QUESTIONS } from '../content/questions'
import { relevantAnswers } from './questions'
import { isActionDone } from './progress'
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

// Milestones by real duration, not by effort tier. The old version bucketed by
// count of the highest-ranked items, so a 30-minute task could land in "Do today"
// while 10-minute ones sat in "Later" - the label promised a time horizon the code
// did not deliver. Now the buckets mean what they say.
const TODAY_MAX_MINUTES = 15
const WEEK_MAX_MINUTES = 60
const TODAY_CAP = 4
const WEEK_CAP = 6

function milestoneFor(): (rec: Rec) => MilestoneId {
  const counts = { today: 0, week: 0, later: 0 }
  return function (rec: Rec): MilestoneId {
    if (
      rec.minutes <= TODAY_MAX_MINUTES &&
      counts.today < TODAY_CAP
    ) {
      counts.today++
      return 'today'
    }
    if (rec.minutes <= WEEK_MAX_MINUTES && counts.week < WEEK_CAP) {
      counts.week++
      return 'week'
    }
    counts.later++
    return 'later'
  }
}

const MAX_ACTIONS = 12
// Someone at the everyday risk level starts with a shorter list they can
// actually finish; the rest is one tap away.
const SHORT_PLAN = 8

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

export function buildPlan(
  answers: Answers,
  locale: Locale = getLocale(),
  opts: { full?: boolean } = {},
): PlanResult {
  const f = computeFlags(answers)
  const tier = computeTier(f)
  const threats = scoreThreats(f, locale)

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

  const ranked = RECS.filter((rec) => {
    if (rec.urgent) return false
    if (rec.minTier !== undefined && tier < rec.minTier) return false
    if (rec.show && !rec.show(f)) return false
    if (rec.hide && rec.hide(f)) return false
    return true
  })
    .map((rec) => ({ rec, s: recScore(rec, threats) }))
    .sort((a, b) => b.s - a.s)

  // Points: harder, longer actions that block more risk are worth more.
  const short = tier === 0 && !opts.full
  const top = selectWithRequirements(ranked, short ? SHORT_PLAN : MAX_ACTIONS)
  // A shorter list must not lose a foundation ("back up your phone"): it
  // takes the place of the lowest-ranked task that is not one.
  if (short) {
    for (const item of ranked) {
      if (!item.rec.foundation || top.includes(item)) continue
      const swap = top.findLastIndex(({ rec }) => !rec.foundation)
      if (swap === -1) break
      top[swap] = item
    }
    top.sort((a, b) => b.s - a.s)
  }
  const moreCount = short ? selectWithRequirements(ranked, MAX_ACTIONS).length - top.length : 0

  // What the plan leaves out on purpose, so the page can say so: things the
  // answers show are already in place, and things this risk level does not need.
  const tierOk = (rec: Rec) => rec.minTier === undefined || tier >= rec.minTier
  const note = (rec: Rec) => ({ id: rec.id, title: localizeRec(rec, locale).title })
  const covered = RECS.filter((rec) => tierOk(rec) && !!rec.hide?.(f)).map(note)
  const skipped = RECS.filter((rec) => !tierOk(rec) && (!rec.show || rec.show(f)) && !rec.hide?.(f)).map(note)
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

  const nextMilestone = milestoneFor()
  const badgeMap = assignBadges(selected, top.map(({ s }) => s))
  const actions: PlannedAction[] = selected.map((rec, i) => ({
    ...localizeRec(rec, locale),
    milestone: nextMilestone(rec),
    points: points[i],
    badges: badgeMap.get(rec.id) ?? [],
  }))
  holdBackBlocked(actions)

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

  return {
    tier,
    tierName: tierName(tier, locale),
    tierSummary: tierSummaries(locale)[tier],
    personas: computePersonas(f, locale),
    threats,
    actions: ordered,
    urgentActions,
    worries: checkWorries(f, threats, locale),
    covered,
    skipped,
    moreCount,
  }
}

// The top-ranked tasks, minus any whose requirement applies to this user but
// fell below the cut: "check the address on your hardware wallet" is no use
// without "get a hardware wallet" next to it. A requirement that was filtered
// out earlier is one the user already meets, so it does not count.
function selectWithRequirements<T extends { rec: Rec }>(ranked: T[], cap: number): T[] {
  const eligible = new Set(ranked.map(({ rec }) => rec.id))
  const dropped = new Set<string>()
  for (;;) {
    const picked = ranked.filter(({ rec }) => !dropped.has(rec.id)).slice(0, cap)
    const ids = new Set(picked.map(({ rec }) => rec.id))
    const orphan = picked.find(({ rec }) => (rec.requires ?? []).some((r) => eligible.has(r) && !ids.has(r)))
    if (!orphan) return picked
    dropped.add(orphan.rec.id)
  }
}

// A task cannot be done before what it builds on, so it never sits in an
// earlier bucket than its requirement: a ten-minute check on a hardware wallet
// does not belong under "Do today" while buying the wallet is under "Later".
function holdBackBlocked(actions: PlannedAction[]): void {
  const order: MilestoneId[] = ['today', 'week', 'later']
  const byId = new Map(actions.map((a) => [a.id, a]))
  // Chains are short; a pass per action is enough to settle them.
  for (let pass = 0; pass < actions.length; pass++) {
    let moved = false
    for (const a of actions) {
      for (const r of a.requires ?? []) {
        const required = byId.get(r)
        if (required && order.indexOf(required.milestone) > order.indexOf(a.milestone)) {
          a.milestone = required.milestone
          moved = true
        }
      }
    }
    if (!moved) return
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

/** Return all urgent incident response actions localized, for the Plan page's
 *  on-demand "Active emergency" toggle when none were picked in Assess. */
export function getAllUrgentActions(locale: Locale = getLocale()): PlannedAction[] {
  return RECS.filter((rec) => rec.urgent).map((rec) => ({
    ...localizeRec(rec, locale),
    milestone: 'today' as MilestoneId,
    points: 0,
    badges: [],
  }))
}
