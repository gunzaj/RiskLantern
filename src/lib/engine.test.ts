import { describe, expect, it } from 'vitest'
import { computeFlags, computeTier, buildPlan } from './engine'
import type { Answers } from '../lib/types'

const answersWith = (q: string, values: string[]): Answers => ({ [q]: values })

describe('computeFlags', () => {
  it('collects flags from selected options', () => {
    const f = computeFlags({ crypto_holdings: ['medium'], pm: ['none'] })
    expect(f.has('crypto.medium')).toBe(true)
    expect(f.has('pm.none')).toBe(true)
    expect(f.has('crypto.large')).toBe(false)
  })
})

describe('computeFlags with hidden answers', () => {
  it('ignores answers to questions the user can no longer see', () => {
    const f = computeFlags({ crypto_holdings: ['none'], hww: ['no'], seed_handling: ['typed'] })
    expect(f.has('crypto.none')).toBe(true)
    expect(f.has('hww.no')).toBe(false)
    expect(f.has('seed.typed')).toBe(false)
  })
})

describe('computeTier', () => {
  it('is tier 0 for a plain user', () => {
    const tier = computeTier(computeFlags(answersWith('crypto_holdings', ['none'])))
    expect(tier).toBe(0)
  })
  it('escalates for medium crypto', () => {
    const tier = computeTier(computeFlags(answersWith('crypto_holdings', ['medium'])))
    expect(tier).toBe(1)
  })
  it('is tier 2 for at-risk professions', () => {
    const flags = computeFlags({
      crypto_holdings: ['none'],
      at_risk: ['yes'],
    })
    expect(computeTier(flags)).toBe(2)
  })
})

describe('buildPlan', () => {
  const answers: Answers = {
    crypto_holdings: ['medium'],
    pm: ['none'],
    email_mfa: ['sms'],
  }
  const plan = buildPlan(answers)

  it('selects at most 12 actions', () => {
    expect(plan.actions.length).toBeLessThanOrEqual(12)
    expect(plan.actions.length).toBeGreaterThan(0)
  })

  it('always sums to exactly 1000 points', () => {
    const sum = plan.actions.reduce((s, a) => s + a.points, 0)
    expect(sum).toBe(1000)
  })

  it('every action carries at least one badge at most where earned', () => {
    const badges = plan.actions.flatMap((a) => a.badges)
    expect(badges).toContain('easiest')
    expect(badges).toContain('best-value')
    expect(badges).toContain('do-first')
  })

  it('marks exactly the easiest action', () => {
    const easiest = plan.actions.filter((a) => a.badges.includes('easiest'))
    expect(easiest.length).toBe(1)
    const minEffort = Math.min(...plan.actions.map((a) => a.effort))
    expect(easiest[0].effort).toBe(minEffort)
  })

  it('respects hide/show conditions (password manager hidden when already used)', () => {
    const plan2 = buildPlan({ ...answers, pm: ['all'] })
    expect(plan2.actions.find((a) => a.id === 'password-manager')).toBeUndefined()
  })

  it('assigns every action a milestone and respects the today/week caps', () => {
    const m = plan.actions.map((a) => a.milestone)
    expect(m.every((x) => ['today', 'week', 'later'].includes(x))).toBe(true)
    expect(plan.actions.filter((a) => a.milestone === 'today').length).toBeLessThanOrEqual(3)
    expect(plan.actions.filter((a) => a.milestone === 'week').length).toBeLessThanOrEqual(5)
  })

  it('builds a valid, non-negative plan for empty or partial answers without crashing', () => {
    expect(() => buildPlan({})).not.toThrow()
    const empty = buildPlan({})
    expect(empty.actions.length).toBeGreaterThan(0)
    expect(empty.actions.every((a) => a.points >= 1)).toBe(true)
    expect(empty.actions.reduce((s, a) => s + a.points, 0)).toBe(1000)
  })
})
