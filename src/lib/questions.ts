import { QUESTIONS } from '../content/questions'
import type { Answers, Question } from './types'

// The questions a user sees, given their answers so far. Questions with a
// showIf predicate are hidden until the condition is met (e.g. crypto-only
// questions appear once the user says they hold crypto).
export function visibleQuestions(answers: Answers): Question[] {
  return QUESTIONS.filter((q) => !q.showIf || q.showIf(answers))
}

// Answers to questions the user can currently see. Answers to hidden
// questions (e.g. crypto details after switching to "No crypto") are kept in
// state so they come back if the gate reopens, but must not affect the plan.
// Repeats until stable, since hiding one question can hide another.
export function relevantAnswers(answers: Answers): Answers {
  let current = answers
  for (;;) {
    const visible = new Set(visibleQuestions(current).map((q) => q.id))
    const next = Object.fromEntries(Object.entries(current).filter(([id]) => visible.has(id)))
    if (Object.keys(next).length === Object.keys(current).length) return next
    current = next
  }
}
