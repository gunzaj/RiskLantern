import type { ThreatStatus } from './types'
import type { PlanResult, PlannedAction } from './types'

// Progress state lives in one flat map: the action id marks the main task done,
// and "id:index" keys mark individual subtasks done. Checking the last subtask
// auto-completes the main task; unchecking the main task resets its subtasks.

export function subtaskKey(actionId: string, index: number): string {
  return `${actionId}:${index}`
}

export function subtaskProgress(
  action: PlannedAction,
  done: Record<string, boolean>,
): { completed: number; total: number } {
  const total = action.subtasks?.length ?? 0
  const completed = action.subtasks?.reduce((n, _s, i) => n + (done[subtaskKey(action.id, i)] ? 1 : 0), 0) ?? 0
  return { completed, total }
}

export function isActionDone(
  action: PlannedAction,
  done: Record<string, boolean>,
): boolean {
  if (action.subtasks?.length) {
    return action.subtasks.every((_s, i) => done[subtaskKey(action.id, i)])
  }
  return !!done[action.id]
}

export function setSubtaskDone(
  action: PlannedAction,
  done: Record<string, boolean>,
  index: number,
  value: boolean,
): Record<string, boolean> {
  const next = { ...done, [subtaskKey(action.id, index)]: value }
  if (!value) {
    delete next[action.id]
    return next
  }
  const allChecked = action.subtasks!.every((_s, i) => next[subtaskKey(action.id, i)])
  if (allChecked) next[action.id] = true
  return next
}

export function setActionDone(
  action: PlannedAction,
  done: Record<string, boolean>,
  value: boolean,
): Record<string, boolean> {
  const next = { ...done }
  if (!action.subtasks?.length) {
    if (value) next[action.id] = true
    else delete next[action.id]
    return next
  }
  action.subtasks.forEach((_s, i) => {
    const key = subtaskKey(action.id, i)
    if (value) next[key] = true
    else delete next[key]
  })
  if (value) next[action.id] = true
  else delete next[action.id]
  return next
}

// Score only counts fully completed actions.
export function earnedPoints(actions: PlannedAction[], done: Record<string, boolean>): number {
  return actions.reduce((sum, a) => sum + (isActionDone(a, done) ? a.points : 0), 0)
}

// A top threat is "covered" once every action defending it is done. Used by
// the landing preview.
export function coveredThreats(
  plan: PlanResult,
  done: Record<string, boolean>,
  limit = 4,
): Record<string, boolean> {
  const map: Record<string, boolean> = {}
  for (const t of plan.threats.slice(0, limit)) {
    map[t.threat.id] = threatStatus(plan, t.threat.id, done).status === 'covered'
  }
  return map
}

/** Where one risk stands, from the habits already in place and the plan tasks
 *  against it.
 *
 *  needs-work  no habit in place and no linked task done
 *  partly      a habit or a finished task protects, with steps remaining
 *  covered     no steps remaining, and a habit or a finished task protects.
 *              This means "every recommended step is in place", never "this
 *              cannot happen".
 *  no-step     nothing on the list fits this user, and nothing is in place */
export function threatStatus(
  plan: PlanResult,
  threatId: string,
  done: Record<string, boolean>,
): { done: number; total: number; habits: number; status: ThreatStatus } {
  const defenders = plan.actions.filter((a) => a.threats.includes(threatId))
  const total = defenders.length
  const completed = defenders.filter((a) => isActionDone(a, done)).length
  const habits = plan.protections.filter((p) => p.inPlace && p.threats.includes(threatId)).length
  const protectedNow = habits > 0 || completed > 0
  const status: ThreatStatus =
    completed < total ? (protectedNow ? 'partly' : 'needs-work') : protectedNow ? 'covered' : 'no-step'
  return { done: completed, total, habits, status }
}

/** 15-minute sprint filter: keeps only tasks taking 15 minutes or less. */
export function filterSprintActions(actions: PlannedAction[], sprintMode: boolean): PlannedAction[] {
  return sprintMode ? actions.filter((a) => a.minutes <= 15) : actions
}

export function sprintStats(actions: PlannedAction[], done: Record<string, boolean>) {
  const quick = actions.filter((a) => a.minutes <= 15)
  let completed = 0
  let minutesLeft = 0
  let pointsLeft = 0
  for (const a of quick) {
    if (isActionDone(a, done)) {
      completed++
    } else {
      minutesLeft += a.minutes
      pointsLeft += a.points
    }
  }
  return { total: quick.length, completed, minutesLeft, pointsLeft }
}
