import { THREATS } from '../content/threats'
import { RECS } from '../content/recommendations'
import { QUESTIONS } from '../content/questions'
import type { Answers, Flags, MilestoneId, PlanResult, PlannedAction, Rec, ScoredThreat } from './types'

export function computeFlags(answers: Answers): Flags {
  const flags: Flags = new Set()
  for (const [questionId, values] of Object.entries(answers)) {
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
  if (f.has('risk.profession')) return 2
  if (f.has('public.yes') && crypto) return 2
  if (
    crypto ||
    f.has('public.somewhat') ||
    f.has('public.yes') ||
    f.has('travel.often') ||
    f.has('incident.simswap') ||
    f.has('incident.hack')
  )
    return 1
  return 0
}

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

// How much raw protection an action adds, before the effort weighting used for points.
function recRisk(rec: Rec, threats: ScoredThreat[]): number {
  let risk = 0
  for (const t of rec.threats) {
    const scored = threats.find((s) => s.threat.id === t)
    if (scored) risk += scored.score * rec.reduction
  }
  return Math.max(risk, 0.5)
}

// Milestones: small urgent bucket first, then the weekly work, then structural stuff.
// Quick wins beyond the "today" cap spill into "week" rather than vanishing.
const TODAY_CAP = 3
const WEEK_CAP = 5

function milestoneFor(): (rec: Rec) => MilestoneId {
  const counts = { today: 0, week: 0, later: 0 }
  return function (rec: Rec): MilestoneId {
    if (rec.effort === 1 && counts.today < TODAY_CAP) {
      counts.today++
      return 'today'
    }
    if (rec.effort <= 2 && counts.week < WEEK_CAP) {
      counts.week++
      return 'week'
    }
    counts.later++
    return 'later'
  }
}

const MAX_ACTIONS = 12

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
  // The whole plan always sums to exactly 1000.
  const selected = ranked.slice(0, MAX_ACTIONS).map(({ rec }) => rec)
  const effortWeight = (e: 1 | 2 | 3) => (e === 1 ? 1 : e === 2 ? 2.2 : 3.6)
  const values = selected.map((rec) => recRisk(rec, threats) * effortWeight(rec.effort))
  const sumValues = values.reduce((a, b) => a + b, 0)
  const points = values.map((v) => Math.max(10, Math.round((v / sumValues) * 1000)))
  const drift = 1000 - points.reduce((a, b) => a + b, 0)
  if (drift !== 0) {
    const biggest = points.indexOf(Math.max(...points))
    points[biggest] += drift
  }

  const nextMilestone = milestoneFor()
  const actions: PlannedAction[] = selected.map((rec, i) => ({
    ...rec,
    milestone: nextMilestone(rec),
    points: points[i],
  }))

  return {
    tier,
    tierName: TIER_META[tier].name,
    tierSummary: TIER_META[tier].summary,
    personas: computePersonas(f),
    threats,
    actions,
  }
}
