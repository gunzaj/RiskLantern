import { describe, expect, it } from 'vitest'
import { buildPlan } from './engine'
import { startGlow, lanternLit } from './protections'
import { setActionDone } from './progress'
import { nextStoryStep, storyMoments } from './story'
import type { Answers } from './types'

const careless: Answers = {
  pm: ['none'],
  email_mfa: ['none'],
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
  money_mfa: ['none'],
  money_alerts: ['no'],
  worries: ['unsure'],
}
const careful: Answers = {
  ...careless,
  pm: ['all'],
  email_mfa: ['key'],
  sms_money: ['no'],
  updates: ['yes'],
  device_backup: ['yes'],
  money_mfa: ['app'],
  money_alerts: ['yes'],
}
const outcomes = (a: Answers | null, done = {}, lock?: string) =>
  Object.fromEntries(storyMoments(a ? buildPlan(a, 'en') : null, done, lock).map((m) => [m.id, m.outcome]))

describe('"Your phone is stolen tonight"', () => {
  it('stops every moment for someone who already does all of it', () => {
    expect(outcomes(careful, {}, 'yes')).toEqual({ lock: 'habit', email: 'habit', sms: 'habit', money: 'habit', photos: 'habit' })
    expect(nextStoryStep(storyMoments(buildPlan(careful, 'en'), {}, 'yes'))).toBeUndefined()
  })

  it('links each open moment to the task that stops it', () => {
    const plan = buildPlan(careless, 'en')
    const moments = storyMoments(plan, {}, 'no')
    expect(Object.fromEntries(moments.map((m) => [m.id, m.outcome]))).toEqual({
      lock: 'task',
      email: 'task',
      sms: 'task',
      money: 'task',
      photos: 'task',
    })
    const ids = (id: string) => moments.find((m) => m.id === id)!.tasks.map((a) => a.id)
    expect(ids('lock')).toEqual(['screen-lock'])
    // With the phone open, the lock comes first for email and money too.
    expect(ids('email')).toEqual(['screen-lock', 'mfa-email'])
    expect(ids('sms')).toContain('kill-sms-2fa')
    expect(ids('money')).toEqual(['screen-lock', 'money-mfa', 'money-alerts'])
    expect(ids('photos')).toEqual(['device-backup'])
    expect(nextStoryStep(moments)!.id).toBe('screen-lock')
  })

  it('never calls email or money "stopped" while the phone itself has no lock', () => {
    // Every habit in place, except the one the story asks about.
    const plan = buildPlan(careful, 'en')
    const open = storyMoments(plan, {}, 'no')
    const of = (id: string, list = open) => list.find((m) => m.id === id)!
    expect(of('lock').outcome).toBe('task')
    for (const id of ['email', 'money']) {
      expect(of(id).outcome, id).toBe('task')
      expect(of(id).unlocked, id).toBe(true)
      expect(of(id).tasks.map((a) => a.id), id).toEqual(['screen-lock'])
    }
    // Nothing is sent by text message, and the photos are backed up either way.
    expect(of('sms').outcome).toBe('habit')
    expect(of('photos').outcome).toBe('habit')
    expect(nextStoryStep(open)!.id).toBe('screen-lock')

    // Once the lock task is finished, the habits behind it count again.
    const lock = [...plan.actions, ...plan.extras].find((a) => a.id === 'screen-lock')!
    const locked = storyMoments(plan, setActionDone(lock, {}, true), 'no')
    expect(locked.map((m) => m.outcome)).toEqual(['habit', 'habit', 'habit', 'habit', 'habit'])
    // Without a plan there is no task to link, so it stays open.
    expect(of('email', storyMoments(null, {}, 'no')).outcome).toBe('open')
  })

  it('does not count a PIN at the phone company as stopping codes sent to the stolen phone', () => {
    // Text-message codes are still in use; the thief holds the SIM itself.
    const texting = { ...careful, sms_money: ['yes'], invest_size: ['large'] }
    const plan = buildPlan(texting, 'en')
    const pin = [...plan.actions, ...plan.extras].find((a) => a.id === 'carrier-pin')!
    expect(pin).toBeDefined()
    const sms = storyMoments(plan, setActionDone(pin, {}, true), 'yes').find((m) => m.id === 'sms')!
    expect(sms.outcome).toBe('task')
    expect(sms.tasks.map((a) => a.id)).toEqual(['kill-sms-2fa'])
    // Dropping the codes does stop it.
    const drop = [...plan.actions, ...plan.extras].find((a) => a.id === 'kill-sms-2fa')!
    expect(storyMoments(plan, setActionDone(drop, {}, true), 'yes').find((m) => m.id === 'sms')!.outcome).toBe('habit')
  })

  it('updates once a linked task is finished', () => {
    const plan = buildPlan(careless, 'en')
    const backup = plan.actions.find((a) => a.id === 'device-backup')!
    const done = setActionDone(backup, {}, true)
    expect(storyMoments(plan, done, 'yes').find((m) => m.id === 'photos')!.outcome).toBe('habit')
  })

  it('asks about the screen lock itself, and works without a plan', () => {
    expect(outcomes(null, {}, undefined).lock).toBe('open')
    expect(outcomes(null, {}, 'yes').lock).toBe('habit')
    expect(outcomes(null, {}, 'yes').email).toBe('open')
    const noMoney = buildPlan({ ...careless, money_accounts: ['none'] }, 'en')
    expect(storyMoments(noMoney, {}, 'yes').find((m) => m.id === 'money')!.notApplicable).toBe(true)
  })
})

describe('lantern start glow', () => {
  it('lights up to 40% from habits and always reaches full at 1000 points', () => {
    const none = buildPlan(careless, 'en').protections
    const all = buildPlan(careful, 'en').protections
    expect(startGlow(none)).toBe(0)
    expect(startGlow(all)).toBeCloseTo(0.4)
    expect(all.every((p) => p.inPlace)).toBe(true)
    for (const p of [none, all]) {
      expect(lanternLit(p, 1000, 1000)).toBeCloseTo(1)
      expect(lanternLit(p, 500, 1000)).toBeGreaterThan(lanternLit(p, 0, 1000))
    }
    // An email with only a password sends no codes by text message, but that
    // is not a protection.
    const bare = buildPlan({ ...careful, email_mfa: ['none'] }, 'en').protections
    expect(bare.find((p) => p.id === 'no-sms')!.inPlace).toBe(false)
    expect(all.find((p) => p.id === 'no-sms')!.inPlace).toBe(true)
    // "Not sure" and partial answers are not protections.
    const unsure = buildPlan({ ...careful, updates: ['unsure'], device_backup: ['partial'], pm: ['some'] }, 'en').protections
    expect(unsure.filter((p) => p.inPlace).map((p) => p.id)).not.toEqual(expect.arrayContaining(['updates', 'device-backup', 'pm']))
  })
})
