import { isActionDone } from './progress'
import type { PlanResult, PlannedAction, ProtectionId } from './types'

// "What if your phone is stolen tonight?" Five moments, each decided by what
// the reader already does or by a task in their plan. No countdowns and no
// statistics: only what their own answers say.

export type MomentId = 'lock' | 'email' | 'sms' | 'money' | 'photos'

/** habit: stopped by something they already do (or a task they finished).
 *  task:  stopped once they finish a task, which is linked.
 *  open:  still open. */
export type Outcome = 'habit' | 'task' | 'open'

export interface Moment {
  id: MomentId
  outcome: Outcome
  /** Open tasks that close this moment, in the order to do them. */
  tasks: PlannedAction[]
  /** Nothing to take here (no money accounts). */
  notApplicable?: boolean
  /** Open only because the phone itself is unlocked: a phone in the thief's
   *  hand is already signed in to email and the bank, and shows the codes. */
  unlocked?: boolean
}

export function storyMoments(
  plan: PlanResult | null,
  done: Record<string, boolean>,
  screenLock: string | undefined,
): Moment[] {
  const steps = plan ? [...plan.actions, ...plan.extras] : []
  const step = (id: string) => steps.find((a) => a.id === id)
  const finished = (id: string) => {
    const a = step(id)
    return !!a && isActionDone(a, done)
  }
  const open = (...ids: string[]) => ids.flatMap((id) => step(id) ?? []).filter((a) => !isActionDone(a, done))
  const protection = (id: ProtectionId) => plan?.protections.find((p) => p.id === id)
  const inPlace = (id: ProtectionId) => !!protection(id)?.inPlace

  const decide = (id: MomentId, stopped: boolean, tasks: PlannedAction[]): Moment => ({
    id,
    outcome: stopped ? 'habit' : tasks.length > 0 ? 'task' : 'open',
    tasks: stopped ? [] : tasks,
  })

  // The assessment does not ask about a screen lock, so the story does.
  const lock = decide('lock', screenLock === 'yes' || finished('screen-lock'), screenLock === 'no' ? open('screen-lock') : [])

  const email = decide('email', inPlace('email-2fa') || finished('mfa-email'), open('mfa-email'))

  // Only "no account sends codes by text" stops this one. A PIN at the phone
  // company stops someone moving the number to their own SIM, but this thief
  // is holding the SIM itself.
  const sms = decide('sms', inPlace('no-sms') || finished('kill-sms-2fa'), open('kill-sms-2fa'))

  const hasMoney = !!protection('money-2fa') || !!protection('alerts')
  const loginLocked = !protection('money-2fa') || inPlace('money-2fa') || finished('money-mfa')
  const alerted = !protection('alerts') || inPlace('alerts') || finished('money-alerts')
  const money: Moment =
    plan && !hasMoney
      ? { id: 'money', outcome: 'habit', tasks: [], notApplicable: true }
      : decide('money', !!plan && loginLocked && alerted, open('money-mfa', 'money-alerts'))

  const photos = decide('photos', inPlace('device-backup') || finished('device-backup'), open('device-backup'))

  // With no screen lock, the thief holds a phone that is already signed in and
  // that receives the login codes itself. A second lock on email or on a money
  // account cannot stop them from there, so those moments stay open until the
  // phone has a lock, whatever else is in place.
  const phoneOpen = screenLock === 'no' && !finished('screen-lock')
  const behindLock = (m: Moment): Moment => {
    if (!phoneOpen || m.notApplicable) return m
    const tasks = [...lock.tasks, ...m.tasks.filter((a) => !lock.tasks.includes(a))]
    return { ...m, outcome: tasks.length > 0 ? 'task' : 'open', tasks, unlocked: true }
  }

  return [lock, behindLock(email), sms, behindLock(money), photos]
}

/** The one thing to do next: the first task that stops a moment. */
export function nextStoryStep(moments: Moment[]): PlannedAction | undefined {
  return moments.find((m) => m.outcome === 'task')?.tasks[0]
}
