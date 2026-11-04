import { THREATS } from '../content/threats'
import { RECS } from '../content/recommendations'
import { QUESTIONS } from '../content/questions'
import { relevantAnswers } from './questions'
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
export const TIER_LEVELS = ['Default', 'Elevated', 'Targeted'] as const

// What computeTier looks at, in plain words for the plan page.
export const TIER_BASIS =
  'Set by how much money is at stake, how visible you are, your work and travel, and any past SIM swap or account takeover.'

export const TIER_SUMMARIES = (): [string, string, string] => [TIER_META[0].summary, TIER_META[1].summary, TIER_META[2].summary]

const TIER_META: Record<0 | 1 | 2, { name: string; summary: string }> = {
  0: {
    name: 'Tier 0: Default',
    summary:
      'You face the everyday threats everyone faces: scams, reused passwords, lost devices. The good news: a short list of boring habits blocks nearly all of it. You can safely ignore the exotic stuff.',
  },
  1: {
    name: 'Tier 1: Elevated',
    summary:
      'Something links you to real money or public visibility, so a few adversaries get more capable and more persistent. Your plan adds redundancy and privacy on top of the fundamentals.',
  },
  2: {
    name: 'Tier 2: Targeted',
    summary:
      'Your profile means some adversaries are capable, motivated, and specifically interested in you. Your plan is structural: independent layers, geographic separation, and hardening, not just better habits.',
  },
}

export function computePersonas(f: Flags): string[] {
  const p: string[] = []
  if (f.has('crypto.small')) p.push('Casual holder')
  if (f.has('crypto.medium')) p.push('Serious holder')
  if (f.has('crypto.large')) p.push('High-value holder')
  if (f.has('money.broker') || f.has('invest.medium') || f.has('invest.large')) p.push('Investor')
  else if (f.has('money.bank')) p.push('Saver')
  if (f.has('money.retirement')) p.push('Retirement planner')
  if (f.has('public.yes')) p.push('Public figure')
  else if (f.has('public.somewhat')) p.push('Semi-public')
  if (f.has('risk.profession')) p.push('At-risk profession')
  if (f.has('travel.often')) p.push('Frequent traveler')
  if (f.has('family.yes')) p.push('Family planner')
  if (p.length === 0) p.push('Everyday user')
  return p
}

export function scoreThreats(f: Flags): ScoredThreat[] {
  return THREATS.map((threat) => {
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
// while 10-minute ones sat in "Later" — the label promised a time horizon the code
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
    (a, b) => a.effort - b.effort || (a.subtasks?.length ?? 0) - (b.subtasks?.length ?? 0),
  )[0]
  add(easiest, 'easiest')

  return badges
}

// Each worry maps to the threat it is really about. A worry is answered, not
// swallowed: the user is told where that threat actually ranks for them.
const WORRY_TO_THREAT: Record<string, { threatId: string; label: string }> = {
  'worry.phishing': { threatId: 'phishing', label: 'Scams & fake support' },
  'worry.hacking': { threatId: 'password-reuse', label: 'Hackers breaking into accounts' },
  'worry.banktakeover': { threatId: 'money-takeover', label: 'Someone draining my bank / broker' },
  'worry.investscam': { threatId: 'investment-scams', label: 'Investment scams & fake advisors' },
  'worry.identity': { threatId: 'identity-theft', label: 'Identity theft' },
  'worry.simswap': { threatId: 'sim-swap', label: 'SIM swap' },
  'worry.malware': { threatId: 'malware', label: 'Malware & viruses' },
  'worry.theft': { threatId: 'physical-theft', label: 'Devices or backups stolen' },
  'worry.coercion': { threatId: 'coercion', label: 'Physical confrontation' },
  'worry.loss': { threatId: 'loss', label: 'Losing access myself' },
  'worry.dataloss': { threatId: 'data-loss', label: 'Losing photos & files' },
  'worry.vendor': { threatId: 'supply-chain', label: 'My wallet company failing me' },
  'worry.privacy': { threatId: 'targeting', label: 'People finding out what I hold' },
}

/** Answer the user's worries with the real ranking. "Not sure" is not a worry to
 *  check — it is a request to be shown what matters, which the ranked list already
 *  does. */
export function checkWorries(f: Flags, threats: ScoredThreat[]): WorryCheck[] {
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
      label: meta.label,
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

export function buildPlan(answers: Answers): PlanResult {
  const f = computeFlags(answers)
  const tier = computeTier(f)
  const threats = scoreThreats(f)

  const ranked = RECS.filter((rec) => {
    if (rec.minTier !== undefined && tier < rec.minTier) return false
    if (rec.show && !rec.show(f)) return false
    if (rec.hide && rec.hide(f)) return false
    return true
  })
    .map((rec) => ({ rec, s: recScore(rec, threats) }))
    .sort((a, b) => b.s - a.s)

  // Points: harder, longer actions that block more risk are worth more.
  const selected = ranked.slice(0, MAX_ACTIONS).map(({ rec }) => rec)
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
  const badgeMap = assignBadges(selected, ranked.slice(0, MAX_ACTIONS).map(({ s }) => s))
  const actions: PlannedAction[] = selected.map((rec, i) => ({
    ...rec,
    milestone: nextMilestone(rec),
    points: points[i],
    badges: badgeMap.get(rec.id) ?? [],
  }))

  // Within each bucket, shortest first — so "Do today" opens with the genuinely
  // quickest win and the reader builds momentum. Points are unaffected.
  const order: Record<MilestoneId, number> = { today: 0, week: 1, later: 2 }
  actions.sort(
    (a, b) =>
      order[a.milestone] - order[b.milestone] || a.minutes - b.minutes,
  )

  // Dependencies last: within each bucket, requirements come before the tasks
  // that need them. Buckets still promise duration, so a requirement in a
  // later bucket stays put and surfaces as a "do X first" hint instead.
  const ordered = orderDependencies(actions)

  return {
    tier,
    tierName: TIER_META[tier].name,
    tierSummary: TIER_META[tier].summary,
    personas: computePersonas(f),
    threats,
    actions: ordered,
    worries: checkWorries(f, threats),
  }
}

// Stable topological pass per milestone bucket. Requirements that are not in
// the plan (or live in another bucket) count as satisfied here.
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
    .filter((r) => byId.has(r) && !done[r])
    .map((r) => byId.get(r)!)
}
