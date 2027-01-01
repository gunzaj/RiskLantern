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

// A top threat is "covered" once every action defending it is done. The plan
// page shows the top three, so callers can pass a smaller limit.
export function coveredThreats(
  plan: PlanResult,
  done: Record<string, boolean>,
  limit = 4,
): Record<string, boolean> {
  const map: Record<string, boolean> = {}
  for (const t of plan.threats.slice(0, limit)) {
    const defenders = plan.actions.filter((a) => a.threats.includes(t.threat.id))
    map[t.threat.id] = defenders.length > 0 && defenders.every((a) => isActionDone(a, done))
  }
  return map
}

/** Compute Exposed / Improving / Covered status for one threat based on its
 *  defending tasks in the plan. */
export function threatStatus(
  plan: PlanResult,
  threatId: string,
  done: Record<string, boolean>,
): { done: number; total: number; status: ThreatStatus } {
  const defenders = plan.actions.filter((a) => a.threats.includes(threatId))
  const total = defenders.length
  const completed = defenders.filter((a) => isActionDone(a, done)).length
  if (total === 0) return { done: 0, total: 0, status: 'exposed' }
  if (completed === total) return { done: completed, total, status: 'covered' }
  if (completed > 0) return { done: completed, total, status: 'improving' }
  return { done: 0, total, status: 'exposed' }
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
