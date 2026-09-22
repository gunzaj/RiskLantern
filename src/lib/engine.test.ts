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
})

// These lock in the fixes made on 22 September 2026. Each one guards a bug that
// was real and observable, so a regression is caught rather than shipped.
describe('buildPlan — milestone buckets mean what they say', () => {
  const answers: Answers = {
    pm: ['all'],
    email_mfa: ['app'],
    sms_money: ['yes'],
    updates: ['yes'],
    past_incidents: ['nothing'],
    family: ['yes'],
    travel: ['often'],
    public_profile: ['somewhat'],
    at_risk: ['no'],
    worries: ['unsure'],
    crypto_holdings: ['medium'],
    hww: ['no'],
    seed_handling: ['typed'],
    backup: ['digital'],
    verify: ['computer'],
    passphrase: ['unknown'],
  }
  const plan = buildPlan(answers)

  it('keeps "Do today" to genuinely short work', () => {
    for (const a of plan.actions.filter((x) => x.milestone === 'today')) {
      expect(a.minutes).toBeLessThanOrEqual(15)
    }
  })

  it('keeps "This week" under an hour', () => {
    for (const a of plan.actions.filter((x) => x.milestone === 'week')) {
      expect(a.minutes).toBeLessThanOrEqual(60)
    }
  })

  it('orders each bucket shortest first', () => {
    for (const bucket of ['today', 'week', 'later'] as const) {
      const mins = plan.actions.filter((a) => a.milestone === bucket).map((a) => a.minutes)
      expect(mins).toEqual([...mins].sort((a, b) => a - b))
    }
  })

  it('gives every action a positive duration', () => {
    for (const a of plan.actions) expect(a.minutes).toBeGreaterThan(0)
  })
})

describe('buildPlan — worries are answered, not swallowed', () => {
  const base: Answers = {
    pm: ['all'],
    email_mfa: ['app'],
    sms_money: ['yes'],
    updates: ['yes'],
    past_incidents: ['nothing'],
    family: ['no'],
    travel: ['often'],
    public_profile: ['somewhat'],
    at_risk: ['no'],
    crypto_holdings: ['medium'],
    hww: ['no'],
    seed_handling: ['typed'],
    backup: ['digital'],
    verify: ['computer'],
    passphrase: ['no'],
  }

  it('returns a check for each worry that maps to a threat', () => {
    const plan = buildPlan({ ...base, worries: ['simswap', 'privacy', 'vendor'] })
    expect(plan.worries.map((w) => w.worryId).sort()).toEqual([
      'worry.privacy',
      'worry.simswap',
      'worry.vendor',
    ])
  })

  it('ranks each check and reports a verdict', () => {
    const plan = buildPlan({ ...base, worries: ['simswap'] })
    const check = plan.worries.find((w) => w.worryId === 'worry.simswap')!
    expect(check.rank).toBeGreaterThan(0)
    expect(check.total).toBeGreaterThan(0)
    expect(['high', 'mid', 'low']).toContain(check.verdict)
  })

  it('treats "not sure" as a request to be shown, not a worry', () => {
    const plan = buildPlan({ ...base, worries: ['unsure'] })
    expect(plan.worries).toEqual([])
  })

  it('changes the ranking when a past incident is reported', () => {
    const clean = buildPlan({ ...base, past_incidents: ['nothing'] })
    const hacked = buildPlan({ ...base, past_incidents: ['hacked'] })
    const score = (p: typeof clean, id: string) => p.threats.find((t) => t.threat.id === id)!.score
    expect(score(hacked, 'password-reuse')).toBeGreaterThan(score(clean, 'password-reuse'))

    const stolen = buildPlan({ ...base, past_incidents: ['stolen'] })
    expect(score(stolen, 'physical-theft')).toBeGreaterThan(score(clean, 'physical-theft'))
  })
})

describe('buildPlan — the passphrase question is not inert', () => {
  const big: Answers = {
    pm: ['all'],
    email_mfa: ['key'],
    sms_money: ['no'],
    updates: ['yes'],
    past_incidents: ['nothing'],
    family: ['no'],
    travel: ['no'],
    public_profile: ['no'],
    at_risk: ['no'],
    worries: ['unsure'],
    crypto_holdings: ['large'],
    hww: ['yes'],
    seed_handling: ['never'],
    backup: ['multi'],
    verify: ['device'],
    passphrase: ['no'],
  }

  it('advises a passphrase only for someone who knows what one is', () => {
    const has = (v: string) =>
      buildPlan({ ...big, passphrase: [v] }).actions.some((a) => a.id === 'passphrase')
    expect(has('no')).toBe(true)
    expect(has('yes')).toBe(false)
    expect(has('unknown')).toBe(false)
  })
})
