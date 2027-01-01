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

  const sms = decide(
    'sms',
    inPlace('no-sms') || finished('kill-sms-2fa') || finished('carrier-pin'),
    open('kill-sms-2fa', 'carrier-pin'),
  )

  const hasMoney = !!protection('money-2fa') || !!protection('alerts')
  const loginLocked = !protection('money-2fa') || inPlace('money-2fa') || finished('money-mfa')
  const alerted = !protection('alerts') || inPlace('alerts') || finished('money-alerts')
  const money: Moment =
    plan && !hasMoney
      ? { id: 'money', outcome: 'habit', tasks: [], notApplicable: true }
      : decide('money', !!plan && loginLocked && alerted, open('money-mfa', 'money-alerts'))

  const photos = decide('photos', inPlace('device-backup') || finished('device-backup'), open('device-backup'))

  return [lock, email, sms, money, photos]
}

/** The one thing to do next: the first task that stops a moment. */
export function nextStoryStep(moments: Moment[]): PlannedAction | undefined {
  return moments.find((m) => m.outcome === 'task')?.tasks[0]
}
