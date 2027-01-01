import { describe, expect, it, vi } from 'vitest'
import { RECS, backupNeeded, bigCrypto, migrateNeeded, seedExposed, selfCustody } from '../content/recommendations'
import { MAX_ACTIONS, TOP_RISKS, buildPlan, computeFlags, computeTier } from './engine'
import { randomProfile, rng } from './profiles'
import { earnedPoints, isActionDone, setActionDone, threatStatus } from './progress'
import { applyAnswers } from './update'
import type { Answers, PlanResult } from './types'

// The release gate: the plan rules checked across 10,000 generated profiles.
// Each check must hold for every single profile (0% failures).
const PROFILES = 10_000
// Ten thousand plans per check take seconds, more on a slow CI runner. The
// default five-second limit is for ordinary unit tests, not for these. Inside
// the loops, failures are collected and asserted once: an assertion per
// profile would cost more time than the plan rules being checked.
vi.setConfig({ testTimeout: 120_000 })
const profiles: { seed: number; answers: Answers; plan: PlanResult }[] = []
for (let seed = 1; seed <= PROFILES; seed++) {
  const answers = randomProfile(seed)
  profiles.push({ seed, answers, plan: buildPlan(answers, 'en') })
}
const ids = (plan: PlanResult) => plan.actions.map((a) => a.id)

describe(`plan rules across ${PROFILES.toLocaleString('en')} generated profiles`, () => {
  it('generates varied profiles, including the dangerous crypto answers', () => {
    const count = (test: (f: Set<string>) => boolean) => profiles.filter((p) => test(computeFlags(p.answers))).length
    expect(count(seedExposed)).toBeGreaterThan(100)
    expect(count(migrateNeeded)).toBeGreaterThan(100)
    expect(count(backupNeeded)).toBeGreaterThan(100)
    expect(count((f) => f.has('hww.yes') && f.has('seedtyped.hwdevice'))).toBeGreaterThan(50)
    expect(new Set(profiles.map((p) => p.plan.tier)).size).toBe(3)
  })

  it('never leaves a dangerous crypto answer without its required task', () => {
    const missing: string[] = []
    for (const { seed, answers, plan } of profiles) {
      const f = computeFlags(answers)
      const planIds = ids(plan)
      const urgent = plan.urgentActions.map((a) => a.id)
      const has = (...anyOf: string[]) => anyOf.some((id) => planIds.includes(id))
      const fail = (what: string) => missing.push(`#${seed}: ${what}`)

      // Words typed into a website, a form or a chat, or given to someone.
      if (selfCustody(f) && f.has('seedtyped.exposed') && !urgent.includes('seed-compromised')) fail('exposed words')
      // An urgent move covers the slower one; otherwise the move is in the plan.
      const moving = urgent.includes('seed-compromised') || has('wallet-migrate', 'get-hww')
      if (selfCustody(f) && f.has('hww.yes') && f.has('seedtyped.hwdevice') && !moving) fail('hardware wallet words typed')
      if (selfCustody(f) && f.has('backup.digital') && bigCrypto(f) && !moving) fail('digital copy, $1,000 or more')
      if (selfCustody(f) && f.has('backup.digital') && !bigCrypto(f) && !has('backup-fix')) fail('digital copy, under $1,000')
      if (selfCustody(f) && f.has('backup.none') && !has('backup-fix')) fail('no copy')
    }
    expect(missing).toEqual([])
  })

  it('marks required tasks and keeps the plan at twelve tasks or fewer', () => {
    const wrong: string[] = []
    const recById = new Map(RECS.map((r) => [r.id, r]))
    for (const { seed, answers, plan } of profiles) {
      if (plan.actions.length > MAX_ACTIONS) wrong.push(`#${seed}: ${plan.actions.length} tasks`)
      const points = plan.actions.reduce((sum, a) => sum + a.points, 0)
      if (points !== (plan.actions.length > 0 ? 1000 : 0)) wrong.push(`#${seed}: ${points} points`)
      const f = computeFlags(answers)
      for (const a of plan.actions) {
        if (!!a.isRequired !== !!recById.get(a.id)!.mandatory?.(f)) wrong.push(`#${seed}: ${a.id} required flag`)
      }
    }
    expect(wrong).toEqual([])
  })

  it('never folds an urgent move into a task that waits for a delivery', () => {
    const wrong: string[] = []
    for (const { seed, answers, plan } of profiles) {
      if (!seedExposed(computeFlags(answers))) continue
      const urgent = plan.urgentActions.find((a) => a.id === 'seed-compromised')
      if (!urgent) wrong.push(`#${seed}: no urgent move`)
      else if ((urgent.requires ?? []).length > 0) wrong.push(`#${seed}: urgent move waits on ${urgent.requires}`)
    }
    expect(wrong).toEqual([])
  })

  it('gives every top risk a linked task whenever a task that fits exists', () => {
    const bare: string[] = []
    for (const { seed, answers, plan } of profiles) {
      const f = computeFlags(answers)
      const tier = computeTier(f)
      for (const { threat } of plan.threats.slice(0, TOP_RISKS)) {
        const status = threatStatus(plan, threat.id, {})
        // "Needs work" always comes with a task to do.
        if (status.status === 'needs-work' && status.total === 0) bare.push(`#${seed}: ${threat.id} needs work, no task`)
        if (status.total > 0) continue
        const fitting = RECS.some(
          (r) =>
            !r.urgent &&
            r.threats.includes(threat.id) &&
            (r.minTier === undefined || tier >= r.minTier) &&
            (!r.show || r.show(f)) &&
            !r.hide?.(f),
        )
        if (fitting) bare.push(`#${seed}: ${threat.id} has a fitting task outside the plan`)
        if (!plan.noStep[threat.id]) bare.push(`#${seed}: ${threat.id} has no task and no reason why`)
      }
    }
    expect(bare).toEqual([])
  })

  it('leaves no top risk on "Needs work" or "Partly covered" once every task is done', () => {
    const left: string[] = []
    for (const { seed, plan } of profiles) {
      let done: Record<string, boolean> = {}
      for (const a of plan.actions) done = setActionDone(a, done, true)
      for (const { threat } of plan.threats.slice(0, TOP_RISKS)) {
        const { status } = threatStatus(plan, threat.id, done)
        if (status !== 'covered' && status !== 'no-step') left.push(`#${seed}: ${threat.id} is ${status}`)
      }
    }
    expect(left).toEqual([])
  })

  it('puts no short task under "Later" unless it waits on a longer one', () => {
    const wrong: string[] = []
    for (const { seed, plan } of profiles) {
      const byId = new Map(plan.actions.map((a) => [a.id, a]))
      const today = plan.actions.filter((a) => a.milestone === 'today')
      if (today.length > 4) wrong.push(`#${seed}: ${today.length} tasks today`)
      for (const a of plan.actions) {
        if (a.milestone === 'today' && a.minutes > 15) wrong.push(`#${seed}: ${a.id} (${a.minutes} min) today`)
        if (a.milestone === 'week' && a.minutes > 60) wrong.push(`#${seed}: ${a.id} (${a.minutes} min) this week`)
        if (a.milestone !== 'later' || a.minutes > 60) continue
        // Under "Later" although it takes an hour or less: it must wait on a
        // task that is itself under "Later", and say so.
        const waits = (a.waitsFor ?? []).map((id) => byId.get(id))
        if (waits.length === 0 || waits.some((w) => w?.milestone !== 'later')) {
          wrong.push(`#${seed}: ${a.id} (${a.minutes} min) under Later`)
        }
      }
      // A chain of waiting tasks ends at a job that really is longer than an hour.
      for (const a of plan.actions.filter((x) => x.milestone === 'later')) {
        let cur = a
        for (let hops = 0; cur.minutes <= 60 && hops < 10; hops++) cur = byId.get(cur.waitsFor![0])!
        if (cur.minutes <= 60) wrong.push(`#${seed}: ${a.id} waits on nothing long`)
      }
      // A 15-minute task sits under "This week" only when "Do today" is full
      // or when it waits on something there.
      const quickInWeek = plan.actions.filter(
        (a) => a.milestone === 'week' && a.minutes <= 15 && !(a.requires ?? []).some((r) => byId.get(r)?.milestone === 'week'),
      )
      if (quickInWeek.length > 0 && today.length < 4) wrong.push(`#${seed}: quick task this week, today not full`)
    }
    expect(wrong).toEqual([])
  })
})

// What an honest person changes in their answers after finishing a task.
const MATCHING: Record<string, (a: Answers) => Answers> = {
  'password-manager': (a) => ({ ...a, pm: ['all'] }),
  'mfa-email': (a) => ({ ...a, email_mfa: [...(a.email_mfa ?? []).filter((v) => v !== 'none' && v !== 'unsure'), 'app'] }),
  passkeys: (a) => ({ ...a, email_mfa: [...(a.email_mfa ?? []).filter((v) => v !== 'none' && v !== 'unsure'), 'key'] }),
  'kill-sms-2fa': (a) => {
    const drop = (values: string[] | undefined) => {
      if (!values) return undefined
      const rest = values.filter((v) => v !== 'sms' && v !== 'unsure')
      return rest.length > 0 ? rest : ['app']
    }
    const out: Answers = { ...a, sms_money: ['no'] }
    const email = drop(a.email_mfa)
    const money = drop(a.money_mfa)
    if (email) out.email_mfa = email
    if (money) out.money_mfa = money
    return out
  },
  'updates-on': (a) => ({ ...a, updates: ['yes'] }),
  'device-backup': (a) => ({ ...a, device_backup: ['yes'] }),
  'money-mfa': (a) => ({ ...a, money_mfa: [...(a.money_mfa ?? []).filter((v) => v !== 'none' && v !== 'unsure'), 'app'] }),
  'money-alerts': (a) => ({ ...a, money_alerts: ['yes'] }),
  'get-hww': (a) => ({ ...a, crypto_where: [...(a.crypto_where ?? []).filter((v) => v !== 'unsure'), 'cold'] }),
  // The task makes one clean paper copy. Someone who already had one on paper
  // now has two.
  'backup-fix': (a) => ({
    ...a,
    backup: (a.backup ?? []).includes('paper-one') ? ['multi'] : ['paper-one'],
  }),
  'metal-backup': (a) => ({
    ...a,
    backup: [...(a.backup ?? []).filter((v) => v !== 'none' && v !== 'unsure'), 'metal'],
  }),
  'verify-device-screen': (a) => ({ ...a, verify: ['device'] }),
  passphrase: (a) => ({ ...a, passphrase: ['yes'] }),
  'wallet-migrate': (a) => ({ ...a, seed_handling: ['never'], backup: ['paper-one'] }),
}

describe(`answer updates across ${PROFILES.toLocaleString('en')} generated profiles`, () => {
  it('never costs a point when answers are updated to match finished tasks', () => {
    const lost: string[] = []
    let updates = 0
    for (const { seed, answers, plan } of profiles) {
      const next = rng(seed * 7919)
      // Finish a random part of the plan, then report exactly those habits.
      let done: Record<string, boolean> = {}
      const finished = plan.actions.filter(() => next() < 0.5)
      for (const a of finished) done = setActionDone(a, done, true)
      let updated = answers
      for (const a of finished) updated = MATCHING[a.id]?.(updated) ?? updated
      if (updated === answers) continue
      updates++

      const before = earnedPoints(plan.actions, done)
      const { state, change } = applyAnswers({ answers, basis: answers, done }, updated, 'en')
      const after = buildPlan(state.basis, 'en', { done: state.done })
      const score = earnedPoints(after.actions, state.done)

      if (score < before) lost.push(`#${seed}: ${before} -> ${score}`)
      if (change.added.length > 0) lost.push(`#${seed}: added ${change.added.map((a) => a.id).join(', ')}`)
      for (const a of finished) {
        const kept = after.actions.find((x) => x.id === a.id)
        if (!kept || !isActionDone(kept, state.done)) lost.push(`#${seed}: ${a.id} no longer done`)
        else if (kept.points < a.points) lost.push(`#${seed}: ${a.id} lost points`)
      }
      // The answers the person sees are the new ones, exactly as given.
      if (JSON.stringify(state.answers) !== JSON.stringify(updated)) lost.push(`#${seed}: the new answers were not stored as given`)

      // Saying it again later (an unrelated save) changes nothing either.
      const again = applyAnswers(state, updated, 'en')
      const third = buildPlan(again.state.basis, 'en', { done: again.state.done })
      if (earnedPoints(third.actions, again.state.done) < score) lost.push(`#${seed}: lost points on the second save`)
    }
    expect(updates).toBeGreaterThan(PROFILES / 2)
    expect(lost).toEqual([])
  })
})

describe('answer updates', () => {
  const base: Answers = {
    pm: ['none'],
    email_mfa: ['sms'],
    sms_money: ['yes'],
    updates: ['no'],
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
  const finishAll = (plan: PlanResult) => plan.actions.reduce((d, a) => setActionDone(a, d, true), {} as Record<string, boolean>)

  it('keeps a full score when every answer is updated to match a finished plan', () => {
    const plan = buildPlan(base, 'en')
    const done = finishAll(plan)
    expect(earnedPoints(plan.actions, done)).toBe(1000)
    const honest: Answers = {
      ...base,
      pm: ['all'],
      email_mfa: ['app'],
      sms_money: ['no'],
      updates: ['yes'],
      device_backup: ['yes'],
      money_mfa: ['app'],
      money_alerts: ['yes'],
    }
    const { state, change } = applyAnswers({ answers: base, basis: base, done }, honest, 'en')
    const after = buildPlan(state.basis, 'en', { done: state.done })
    expect(earnedPoints(after.actions, state.done)).toBe(1000)
    expect(ids(after).sort()).toEqual(ids(plan).sort())
    expect(change.added).toEqual([])
    // A habit counts once: the finished task is the credit, not a second
    // "already in place" protection on top.
    expect(after.protections.find((p) => p.id === 'pm')!.inPlace).toBe(false)
  })

  it('ticks off an open task when the answers say the habit is now in place', () => {
    const plan = buildPlan(base, 'en')
    expect(ids(plan)).toContain('password-manager')
    const { state, change } = applyAnswers({ answers: base, basis: base, done: {} }, { ...base, pm: ['all'] }, 'en')
    expect(change.completed.map((a) => a.id)).toEqual(['password-manager'])
    expect(change.scoreAfter).toBeGreaterThan(change.scoreBefore)
    const after = buildPlan(state.basis, 'en', { done: state.done })
    expect(isActionDone(after.actions.find((a) => a.id === 'password-manager')!, state.done)).toBe(true)
  })

  it('puts a task back as open when the answers say the habit stopped', () => {
    const plan = buildPlan(base, 'en')
    const pm = plan.actions.find((a) => a.id === 'password-manager')!
    const done = setActionDone(pm, {}, true)
    const matched = applyAnswers({ answers: base, basis: base, done }, { ...base, pm: ['all'] }, 'en').state
    const { state, change } = applyAnswers(matched, { ...base, pm: ['none'] }, 'en')
    expect(change.reopened.map((a) => a.id)).toEqual(['password-manager'])
    const after = buildPlan(state.basis, 'en', { done: state.done })
    const back = after.actions.find((a) => a.id === 'password-manager')!
    expect(isActionDone(back, state.done)).toBe(false)
  })

  it('adds tasks and says why when an answer brings a new risk', () => {
    const plan = buildPlan(base, 'en')
    const done = finishAll(plan)
    const withCrypto: Answers = {
      ...base,
      money_accounts: ['bank', 'crypto'],
      crypto_holdings: ['medium'],
      crypto_where: ['hot'],
      backup: ['none'],
      seed_handling: ['never'],
      verify: ['computer'],
    }
    const { change } = applyAnswers({ answers: base, basis: base, done }, withCrypto, 'en')
    expect(change.added.length).toBeGreaterThan(0)
    expect(change.added.map((a) => a.id)).toContain('backup-fix')
    expect(change.scoreAfter).toBeLessThan(change.scoreBefore)
    expect(change.groups.length).toBeGreaterThan(0)
  })

  it('adds the mandatory task when an updated answer is a dangerous one', () => {
    const holder: Answers = {
      ...base,
      money_accounts: ['crypto'],
      crypto_holdings: ['small'],
      crypto_where: ['hot'],
      backup: ['multi'],
      seed_handling: ['never'],
      verify: ['computer'],
    }
    const before = buildPlan(holder, 'en')
    expect(ids(before)).not.toContain('backup-fix')
    const { state, change } = applyAnswers({ answers: holder, basis: holder, done: {} }, { ...holder, backup: ['cloud'] }, 'en')
    expect(change.added.map((a) => a.id)).toContain('backup-fix')
    expect(buildPlan(state.basis, 'en').actions.find((a) => a.id === 'backup-fix')!.isRequired).toBe(true)
  })

  it('keeps a finished task in a plan saved before this release, with its points', () => {
    // The old version dropped a finished task once the answer matched it.
    const plan = buildPlan(base, 'en')
    const pm = plan.actions.find((a) => a.id === 'password-manager')!
    const done = setActionDone(pm, {}, true)
    const legacy = buildPlan({ ...base, pm: ['all'] }, 'en', { done })
    const kept = legacy.actions.find((a) => a.id === 'password-manager')
    expect(kept).toBeDefined()
    expect(earnedPoints(legacy.actions, done)).toBeGreaterThan(0)
    expect(legacy.protections.find((p) => p.id === 'pm')!.inPlace).toBe(false)
  })
})
