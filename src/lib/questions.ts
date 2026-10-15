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

// Sections shown to the user while answering. Kept separate from the content's
// internal `section` field, which groups by scoring purpose, not reading order.
export const QUESTION_GROUPS: { label: string; ids: string[] }[] = [
  { label: 'Basics', ids: ['pm', 'email_mfa', 'sms_money', 'updates', 'device_backup'] },
  { label: 'About you', ids: ['past_incidents', 'family', 'travel', 'public_profile', 'at_risk'] },
  { label: 'Money', ids: ['money_accounts', 'invest_size', 'money_mfa', 'money_alerts'] },
  { label: 'Worries', ids: ['worries'] },
  { label: 'Crypto', ids: ['crypto_holdings', 'hww', 'seed_handling', 'backup', 'verify', 'passphrase'] },
]

export function questionGroup(questionId: string): string | undefined {
  return QUESTION_GROUPS.find((g) => g.ids.includes(questionId))?.label
}

// The sections that currently have at least one visible question, in order.
export function visibleGroups(answers: Answers): { label: string; questions: Question[] }[] {
  const qs = visibleQuestions(answers)
  return QUESTION_GROUPS.map((g) => ({
    label: g.label,
    questions: qs.filter((q) => g.ids.includes(q.id)),
  })).filter((g) => g.questions.length > 0)
}
