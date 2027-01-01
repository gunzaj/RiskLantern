import { RECS } from '../content/recommendations'
import { buildPlan, computeFlags } from './engine'
import { questionGroup } from './questions'
import { earnedPoints, isActionDone, setActionDone } from './progress'
import type { Answers, PlannedAction, PlanNote } from './types'
import type { Locale } from '../i18n'

// Changing an answer must never punish honesty.
//
// The plan is built from `basis`: the answers as they stood before the plan's
// own tasks changed them. When someone finishes "set up a password manager"
// and then updates the answer to "I use one for everything", the answer they
// see changes, but the basis keeps the earlier one. The plan therefore stays
// the same plan, the finished task stays finished, and its points stay earned.
// The habit is credited once, as a finished task, and not a second time as an
// existing protection.
//
// Everything else flows through as before: a new risk (holding crypto for the
// first time) rebuilds the plan and may add tasks; a habit that stopped puts
// its task back as open.

export interface PlanState {
  answers: Answers
  /** What the plan is built from. Equal to `answers` until a finished task's
   *  habit is reported. */
  basis: Answers
  done: Record<string, boolean>
}

export interface PlanChange {
  /** Tasks that are new in the plan. */
  added: PlanNote[]
  /** Open tasks that no longer apply. */
  removed: PlanNote[]
  /** Tasks ticked off because the new answers say the habit is in place. */
  completed: PlanNote[]
  /** Finished tasks put back because the new answers say the habit stopped. */
  reopened: PlanNote[]
  /** Urgent steps that are new. */
  urgent: PlanNote[]
  /** The sections (as named in the assessment) whose answers changed the plan. */
  groups: string[]
  scoreBefore: number
  scoreAfter: number
}

const same = (a: string[] = [], b: string[] = []) => a.length === b.length && a.every((v) => b.includes(v))
const note = (a: PlannedAction): PlanNote => ({ id: a.id, title: a.title })

export const isEmptyChange = (c: PlanChange) =>
  c.added.length + c.removed.length + c.completed.length + c.reopened.length + c.urgent.length === 0

/** Take new answers into a saved plan. Returns the state to store and what
 *  changed in the plan because of it. */
export function applyAnswers(
  prev: PlanState,
  next: Answers,
  locale?: Locale,
): { state: PlanState; change: PlanChange } {
  const first = Object.keys(prev.answers).length === 0
  const oldBasis = first ? next : prev.basis
  const oldPlan = buildPlan(oldBasis, locale, { done: prev.done })
  const inOldPlan = new Map(oldPlan.actions.map((a) => [a.id, a]))

  const fOldAnswers = computeFlags(prev.answers)
  const fOldBasis = computeFlags(oldBasis)
  const fNext = computeFlags(next)

  let done = { ...prev.done }
  const completed: PlanNote[] = []
  const reopened: PlanNote[] = []
  let basis: Answers = { ...next }
  const reverts: Answers[] = []

  if (!first) {
    for (const rec of RECS) {
      if (rec.urgent || !rec.habit) continue
      const planned = inOldPlan.get(rec.id)
      const nowIn = rec.habit.inPlace(fNext)
      const touched = rec.habit.questions.some((q) => !same(prev.answers[q], next[q]))

      // The habit stopped: a finished task goes back on the list.
      if (!nowIn && rec.habit.inPlace(fOldAnswers) && planned && isActionDone(planned, done)) {
        done = setActionDone(planned, done, false)
        reopened.push(note(planned))
        continue
      }
      if (!planned || !nowIn) continue

      // The answers now say this plan task's habit is in place. Saying so
      // ticks the task off; it is never a reason to lose it.
      if (!isActionDone(planned, done) && touched && !rec.habit.inPlace(fOldBasis)) {
        done = setActionDone(planned, done, true)
        completed.push(note(planned))
      }
      // A finished task with its habit in place: the plan keeps working from
      // the answers it was built on, so it stays the same plan.
      if (isActionDone(planned, done)) {
        reverts.push(
          rec.habit.revert?.(next, oldBasis) ??
            Object.fromEntries(rec.habit.questions.map((q) => [q, oldBasis[q] ?? []])),
        )
      }
    }
    for (const patch of reverts) {
      for (const [q, values] of Object.entries(patch)) {
        if (values.length > 0) basis[q] = values
        else delete basis[q]
      }
    }
  }

  const newPlan = buildPlan(basis, locale, { done })
  const oldIds = new Set(oldPlan.actions.map((a) => a.id))
  const newIds = new Set(newPlan.actions.map((a) => a.id))
  const oldUrgent = new Set(oldPlan.urgentActions.map((a) => a.id))
  const changedGroups = new Set<string>()
  for (const q of new Set([...Object.keys(oldBasis), ...Object.keys(basis)])) {
    if (same(oldBasis[q], basis[q])) continue
    const group = questionGroup(q, locale)
    if (group) changedGroups.add(group)
  }

  const change: PlanChange = first
    ? { added: [], removed: [], completed: [], reopened: [], urgent: [], groups: [], scoreBefore: 0, scoreAfter: 0 }
    : {
        added: newPlan.actions.filter((a) => !oldIds.has(a.id)).map(note),
        removed: oldPlan.actions.filter((a) => !newIds.has(a.id)).map(note),
        completed,
        reopened,
        urgent: newPlan.urgentActions.filter((a) => !oldUrgent.has(a.id)).map(note),
        groups: [...changedGroups],
        scoreBefore: earnedPoints(oldPlan.actions, prev.done),
        scoreAfter: earnedPoints(newPlan.actions, done),
      }

  // Keep the basis only where it differs in substance: with no reverts it is
  // simply the answers.
  if (reverts.length === 0) basis = { ...next }
  return { state: { answers: next, basis, done }, change }
}
