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
    const f = computeFlags({ crypto_holdings: ['none'], crypto_where: ['hot'], seed_handling: ['typed'] })
    expect(f.has('crypto.none')).toBe(true)
    expect(f.has('custody.hot')).toBe(false)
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
describe('buildPlan, milestone buckets mean what they say', () => {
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
    crypto_where: ['hot'],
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

  it('orders each bucket shortest first, apart from tasks waiting on another', () => {
    const inPlan = new Set(plan.actions.map((a) => a.id))
    for (const bucket of ['today', 'week', 'later'] as const) {
      const mins = plan.actions
        .filter((a) => a.milestone === bucket && !(a.requires ?? []).some((r) => inPlan.has(r)))
        .map((a) => a.minutes)
      expect(mins).toEqual([...mins].sort((a, b) => a - b))
    }
  })

  it('gives every action a positive duration', () => {
    for (const a of plan.actions) expect(a.minutes).toBeGreaterThan(0)
  })
})

describe('buildPlan, worries are answered, not swallowed', () => {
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
    crypto_where: ['hot'],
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

describe('buildPlan, the passphrase question is not inert', () => {  const big: Answers = {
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
    crypto_where: ['cold'],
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

describe('buildPlan, task dependencies', () => {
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
    crypto_where: ['hot'],
    seed_handling: ['typed'],
    seed_where: ['hot-app'],
    backup: ['none'],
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
    expect(unmetRequires(recovery, plan.actions, {}).map((a) => a.id)).toEqual(['backup-fix', 'get-hww'])
    const backup = plan.actions.find((a) => a.id === 'backup-fix')!
    expect(
      unmetRequires(recovery, plan.actions, setActionDone(backup, {}, true)).map((a) => a.id),
    ).toEqual(['get-hww'])
    // The action id alone is not "done" while its subtasks are still open.
    expect(
      unmetRequires(recovery, plan.actions, { 'backup-fix': true }).map((a) => a.id),
    ).toEqual(['backup-fix', 'get-hww'])
  })

  it('ignores requirements that are not in the plan', () => {
    const plan = buildPlan(cryptoBase)
    const recovery = plan.actions.find((a) => a.id === 'test-recovery')!
    // backup-fix done plus a bogus requirement id
    const withBogus = { ...recovery, requires: [...(recovery.requires ?? []), 'nope'] }
    const backup = plan.actions.find((a) => a.id === 'backup-fix')!
    const wallet = plan.actions.find((a) => a.id === 'get-hww')!
    const done = setActionDone(wallet, setActionDone(backup, {}, true), true)
    expect(unmetRequires(withBogus, plan.actions, done)).toEqual([])
  })

  it('never puts a task in an earlier bucket than what it requires', () => {
    const plan = buildPlan(cryptoBase)
    const order = ['today', 'week', 'later']
    const byId = new Map(plan.actions.map((a) => [a.id, a]))
    for (const a of plan.actions) {
      for (const r of a.requires ?? []) {
        const required = byId.get(r)
        if (!required) continue
        expect(order.indexOf(a.milestone), `${a.id} after ${r}`).toBeGreaterThanOrEqual(order.indexOf(required.milestone))
      }
    }
    // The ten-minute address check waits with the wallet it needs.
    expect(byId.get('verify-device-screen')?.milestone).toBe(byId.get('get-hww')?.milestone)
  })

  it('keeps hardware-wallet tasks away from a small holder with only a wallet app', () => {
    const ids = buildPlan({ ...cryptoBase, crypto_holdings: ['small'] }).actions.map((a) => a.id)
    expect(ids).not.toContain('get-hww')
    for (const id of ['verify-device-screen', 'passphrase', 'test-recovery']) expect(ids, id).not.toContain(id)
  })

  it('never keeps a task whose requirement applies but did not make the plan', () => {
    const eligibleWallet = (a: Answers) => !(a.crypto_where ?? []).includes('cold')
    for (const where of [['hot'], ['exchange', 'hot'], ['unsure']]) {
      for (const size of ['small', 'medium', 'large']) {
        const answers = { ...cryptoBase, crypto_holdings: [size], crypto_where: where, family: ['yes'], travel: ['often'] }
        const ids = buildPlan(answers).actions.map((a) => a.id)
        if (eligibleWallet(answers) && !ids.includes('get-hww')) {
          for (const id of ['verify-device-screen', 'passphrase', 'split-hot-cold', 'slip39', 'multisig']) {
            expect(ids, `${id} for ${size}/${where.join('+')}`).not.toContain(id)
          }
        }
      }
    }
  })
})

describe('buildPlan, general audience branches', () => {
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

describe('buildPlan, several sign-in protections at once', () => {
  const base: Answers = {
    pm: ['all'],
    sms_money: ['no'],
    updates: ['yes'],
    device_backup: ['yes'],
    past_incidents: ['nothing'],
    money_accounts: ['bank'],
    invest_size: ['small'],
    money_alerts: ['yes'],
    worries: ['unsure'],
  }
  const ids = (a: Answers) => buildPlan(a).actions.map((x) => x.id)
  const simSwap = (a: Answers) => buildPlan(a).threats.find((s) => s.threat.id === 'sim-swap')!.score

  // The weakest method that is switched on is the one an attacker uses, so a
  // text-message fallback still counts even next to an authenticator app.
  it('still asks to drop SMS when it sits beside a stronger method', () => {
    const mixed = { ...base, email_mfa: ['app', 'sms'], money_mfa: ['app', 'sms'] }
    const strong = { ...base, email_mfa: ['app'], money_mfa: ['app'] }
    expect(ids(mixed)).toContain('kill-sms-2fa')
    expect(ids(strong)).not.toContain('kill-sms-2fa')
    expect(simSwap(mixed)).toBeGreaterThan(simSwap(strong))
  })

  it('does not ask to set up what is already there', () => {
    const plan = ids({ ...base, email_mfa: ['sms', 'app', 'key'], money_mfa: ['sms', 'key'] })
    expect(plan).not.toContain('mfa-email')
    expect(plan).not.toContain('passkeys')
    expect(plan).not.toContain('money-mfa')
  })
})

describe('buildPlan, exchange, wallet app and hardware wallet are different risks', () => {
  const holder = (where: string[], extra: Answers = {}): Answers => ({
    pm: ['all'],
    email_mfa: ['key'],
    money_accounts: ['crypto'],
    crypto_holdings: ['medium'],
    crypto_where: where,
    ...extra,
  })
  const keyTheft = (a: Answers) =>
    buildPlan(a).threats.find((s) => s.threat.id === 'remote-key-theft')!.likelihood
  const ids = (a: Answers) => buildPlan(a).actions.map((x) => x.id)

  it('rates key theft highest for a wallet app and lowest for a hardware wallet', () => {
    expect(keyTheft(holder(['hot']))).toBeGreaterThan(keyTheft(holder(['hot', 'cold'])))
    expect(keyTheft(holder(['hot', 'cold']))).toBeGreaterThan(keyTheft(holder(['exchange'])))
    expect(keyTheft(holder(['exchange']))).toBeGreaterThan(keyTheft(holder(['cold'])))
  })

  it('gives an exchange-only holder no recovery-word or passphrase tasks', () => {
    const plan = ids(holder(['exchange']))
    for (const id of ['backup-fix', 'test-recovery', 'metal-backup', 'verify-device-screen', 'passphrase']) {
      expect(plan, id).not.toContain(id)
    }
    expect(plan).toContain('get-hww')
  })

  it('treats a recovery phrase in a password manager or online storage as a digital copy', () => {
    // Under $1,000: a paper copy first, then delete the digital one.
    for (const place of ['pm', 'cloud', 'digital', 'unsure']) {
      expect(ids(holder(['hot'], { backup: [place], crypto_holdings: ['small'] })), place).toContain('backup-fix')
    }
    // From $1,000: the words move with the crypto to a new wallet instead.
    for (const place of ['pm', 'cloud', 'digital']) {
      const plan = ids(holder(['hot'], { backup: [place] }))
      expect(plan, place).toContain('get-hww')
      expect(plan, place).not.toContain('backup-fix')
    }
    expect(ids(holder(['cold'], { backup: ['metal', 'multi'] }))).not.toContain('backup-fix')
  })

  it('does not push a hardware wallet on someone who has one', () => {
    expect(ids(holder(['exchange', 'cold']))).not.toContain('get-hww')
  })

  it('asks exchange users to lock down the exchange account, and nobody else', () => {
    expect(ids(holder(['exchange']))).toContain('exchange-security')
    expect(ids(holder(['exchange', 'cold']))).toContain('exchange-security')
    expect(ids(holder(['hot']))).not.toContain('exchange-security')
    expect(ids(holder(['cold']))).not.toContain('exchange-security')
  })
})

describe('buildPlan, updates on only one device', () => {
  const malware = (updates: string) =>
    buildPlan({ pm: ['all'], updates: [updates] }).threats.find((s) => s.threat.id === 'malware')!.likelihood
  const ids = (updates: string) => buildPlan({ pm: ['all'], updates: [updates] }).actions.map((x) => x.id)

  it('counts one un-updated device as a risk, but a smaller one than two', () => {
    expect(malware('phone')).toBeGreaterThan(malware('yes'))
    expect(malware('computer')).toBe(malware('phone'))
    expect(malware('no')).toBeGreaterThan(malware('phone'))
  })

  it('keeps the "turn on updates" task until every device is covered', () => {
    expect(ids('phone')).toContain('updates-on')
    expect(ids('computer')).toContain('updates-on')
    expect(ids('yes')).not.toContain('updates-on')
  })
})

describe('buildPlan, short plans and what is left out', () => {
  const everyday: Answers = {
    pm: ['all'],
    email_mfa: ['sms'],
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
    worries: ['unsure'],
  }

  it('starts someone at the everyday level with a shorter list, and offers the rest as optional steps', () => {
    const plan = buildPlan(everyday)
    expect(plan.tier).toBe(0)
    expect(plan.actions.length).toBeLessThanOrEqual(8)
    expect(plan.moreCount).toBeGreaterThan(0)
    expect(plan.extras.length).toBe(plan.moreCount)
    // The score belongs to the plan alone: extra steps are worth no points.
    expect(plan.actions.reduce((sum, a) => sum + a.points, 0)).toBe(1000)
    expect(plan.extras.every((a) => a.optional && a.points === 0)).toBe(true)
    const inPlan = new Set(plan.actions.map((a) => a.id))
    expect(plan.extras.some((a) => inPlan.has(a.id))).toBe(false)
  })

  it('never drops a foundation task from the short list', () => {
    const plan = buildPlan(everyday)
    expect(plan.extras.filter((a) => a.foundation)).toEqual([])
    expect(plan.actions.some((a) => a.foundation)).toBe(true)
  })

  it('names what the answers already cover and what this risk level can skip', () => {
    const plan = buildPlan(everyday)
    const ids = plan.actions.map((a) => a.id)
    expect(plan.covered.map((c) => c.id)).toEqual(expect.arrayContaining(['password-manager', 'updates-on']))
    expect(plan.skipped.map((s) => s.id)).toEqual(expect.arrayContaining(['separate-inbox', 'lockdown-mode']))
    for (const note of [...plan.covered, ...plan.skipped]) expect(ids, note.id).not.toContain(note.id)
  })

  it('lets every risk level open more steps without changing the score', () => {
    const plan = buildPlan({ ...everyday, invest_size: ['large'] })
    expect(plan.tier).toBeGreaterThan(0)
    expect(plan.actions.length).toBe(12)
    expect(plan.moreCount).toBeGreaterThan(0)
    expect(plan.actions.reduce((sum, a) => sum + a.points, 0)).toBe(1000)
    expect(plan.extras.every((a) => a.points === 0)).toBe(true)
  })
})
