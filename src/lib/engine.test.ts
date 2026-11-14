import { describe, expect, it } from 'vitest'
import { tierLevels, buildPlan, computeFlags, computeTier, unmetRequires } from './engine'
import type { Answers } from '../lib/types'
import { setActionDone } from './progress'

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
    expect(plan.actions.filter((a) => a.milestone === 'today').length).toBeLessThanOrEqual(4)
    expect(plan.actions.filter((a) => a.milestone === 'week').length).toBeLessThanOrEqual(6)
  })

  it('builds a valid, non-negative plan for empty or partial answers without crashing', () => {
    expect(() => buildPlan({})).not.toThrow()
    const empty = buildPlan({})
    expect(empty.actions.length).toBeGreaterThan(0)
    expect(empty.actions.every((a) => a.points >= 1)).toBe(true)
    expect(empty.actions.reduce((s, a) => s + a.points, 0)).toBe(1000)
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

describe('buildPlan — the passphrase question is not inert', () => {  const big: Answers = {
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

describe('buildPlan — task dependencies', () => {
  const cryptoBase: Answers = {
    pm: ['all'],
    email_mfa: ['key'],
    sms_money: ['no'],
    updates: ['yes'],
    device_backup: ['yes'],
    past_incidents: ['nothing'],
    family: ['no'],
    travel: ['no'],
    public_profile: ['no'],
    at_risk: ['no'],
    worries: ['unsure'],
    money_accounts: ['crypto'],
    crypto_holdings: ['medium'],
    hww: ['no'],
    seed_handling: ['typed'],
    backup: ['digital'],
    verify: ['computer'],
    passphrase: ['no'],
  }

  it('orders backup-fix before test-recovery in the same bucket', () => {
    const plan = buildPlan(cryptoBase)
    const ids = plan.actions.map((a) => a.id)
    expect(ids).toContain('backup-fix')
    expect(ids).toContain('test-recovery')
    expect(ids.indexOf('backup-fix')).toBeLessThan(ids.indexOf('test-recovery'))
  })

  it('reports unfinished in-plan requirements', () => {
    const plan = buildPlan(cryptoBase)
    const recovery = plan.actions.find((a) => a.id === 'test-recovery')!
    expect(unmetRequires(recovery, plan.actions, {}).map((a) => a.id)).toEqual(['backup-fix'])
    const backup = plan.actions.find((a) => a.id === 'backup-fix')!
    expect(
      unmetRequires(recovery, plan.actions, setActionDone(backup, {}, true)).map((a) => a.id),
    ).toEqual([])
    // The action id alone is not "done" while its subtasks are still open.
    expect(
      unmetRequires(recovery, plan.actions, { 'backup-fix': true }).map((a) => a.id),
    ).toEqual(['backup-fix'])
  })

  it('ignores requirements that are not in the plan', () => {
    const plan = buildPlan(cryptoBase)
    const recovery = plan.actions.find((a) => a.id === 'test-recovery')!
    // backup-fix done plus a bogus requirement id
    const withBogus = { ...recovery, requires: [...(recovery.requires ?? []), 'nope'] }
    const backup = plan.actions.find((a) => a.id === 'backup-fix')!
    expect(unmetRequires(withBogus, plan.actions, setActionDone(backup, {}, true))).toEqual([])
  })
})

describe('buildPlan — general audience branches', () => {
  const saver: Answers = {
    pm: ['some'],
    email_mfa: ['app'],
    sms_money: ['no'],
    updates: ['yes'],
    device_backup: ['no'],
    past_incidents: ['nothing'],
    family: ['no'],
    travel: ['no'],
    public_profile: ['no'],
    at_risk: ['no'],
    money_accounts: ['bank'],
    invest_size: ['small'],
    money_mfa: ['sms'],
    money_alerts: ['no'],
    worries: ['banktakeover', 'dataloss'],
    crypto_holdings: ['none'],
  }

  const investor: Answers = {
    pm: ['all'],
    email_mfa: ['app'],
    sms_money: ['no'],
    updates: ['yes'],
    device_backup: ['yes'],
    past_incidents: ['breach'],
    family: ['yes'],
    travel: ['no'],
    public_profile: ['no'],
    at_risk: ['no'],
    money_accounts: ['bank', 'broker', 'retirement'],
    invest_size: ['large'],
    money_mfa: ['none'],
    money_alerts: ['no'],
    worries: ['investscam', 'identity'],
    crypto_holdings: ['none'],
  }

  it('gives a saver money + backup actions and no crypto actions', () => {
    const plan = buildPlan(saver)
    const ids = plan.actions.map((a) => a.id)
    expect(ids).toContain('money-alerts')
    expect(ids).toContain('device-backup')
    expect(ids.some((id) => plan.actions.find((a) => a.id === id)?.category === 'crypto')).toBe(false)
    expect(plan.personas).toContain('Saver')
  })

  it('escalates an investor to tier 1+ with money defenses', () => {
    const plan = buildPlan(investor)
    expect(plan.tier).toBeGreaterThanOrEqual(1)
    const ids = plan.actions.map((a) => a.id)
    expect(ids).toContain('money-mfa')
    expect(ids).toContain('credit-freeze')
    expect(ids).toContain('scam-rules')
    expect(plan.personas).toContain('Investor')
  })

  it('answers the new money worries against real threats', () => {
    const plan = buildPlan(investor)
    expect(plan.worries.map((w) => w.worryId).sort()).toEqual([
      'worry.identity',
      'worry.investscam',
    ])
  })

  it('ranks money-takeover high for weak money MFA', () => {
    const weak = buildPlan(investor)
    const strong = buildPlan({ ...investor, money_mfa: ['key'] })
    const score = (p: typeof weak, id: string) => p.threats.find((t) => t.threat.id === id)!.score
    expect(score(weak, 'money-takeover')).toBeGreaterThan(score(strong, 'money-takeover'))
  })
})

describe('tierLevels', () => {
  it('matches the tier names the plan reports', () => {
    const cases: Answers[] = [{}, { money_accounts: ['broker'] }, { at_risk: ['yes'] }]
    for (const answers of cases) {
      const plan = buildPlan(answers)
      expect(plan.tierName).toContain(tierLevels()[plan.tier])
    }
  })
})
