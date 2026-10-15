import { QUESTIONS } from '../content/questions'
import type { Answers, Question } from './types'

// The questions a user sees, given their answers so far. Questions with a
// showIf predicate are hidden until the condition is met (e.g. crypto-only
// questions appear once the user says they hold crypto).
export function visibleQuestions(answers: Answers): Question[] {
  return QUESTIONS.filter((q) => !q.showIf || q.showIf(answers))
}
