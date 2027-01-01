import { QUESTIONS } from '../content/questions'
import { localizeQuestion } from '../i18n/content'
import { getLocale, t, type Locale } from '../i18n'
import type { Answers, Question } from './types'

function rawVisibleQuestions(answers: Answers): Question[] {
  return QUESTIONS.filter((q) => !q.showIf || q.showIf(answers))
}

// The questions a user sees. Gates are resolved against the answers that are
// still relevant, not the raw state: when "None of these" hides the crypto
// question, its old answer must not keep the follow-up crypto questions visible.
export function visibleQuestions(answers: Answers, locale: Locale = getLocale()): Question[] {
  const relevant = relevantAnswers(answers)
  return rawVisibleQuestions(relevant).map((q) => {
    const localized = localizeQuestion(q, locale)
    // Answers that would contradict an earlier one are left out of the list.
    if (!q.options.some((o) => o.showIf)) return localized
    return { ...localized, options: localized.options.filter((o) => !o.showIf || o.showIf(relevant)) }
  })
}

// Answers to questions the user can currently see. Answers to hidden
// questions (e.g. crypto details after switching to "No crypto") are kept in
// state so they come back if the gate reopens, but must not affect the plan.
// Repeats until stable, since hiding one question can hide another.
export function relevantAnswers(answers: Answers): Answers {
  let current = answers
  for (;;) {
    const visible = new Set(rawVisibleQuestions(current).map((q) => q.id))
    const next = Object.fromEntries(Object.entries(current).filter(([id]) => visible.has(id)))
    if (Object.keys(next).length === Object.keys(current).length) return next
    current = next
  }
}

// Keep one answer per single-choice question and stop multi-choice answers from
// contradicting each other (e.g. "None of these" plus "Bank account"). The last
// pick wins, which is how the assessment behaves when the user clicks.
export function normalizeSelection(question: Question, values: string[]): string[] {
  const valid = values.filter((v) => question.options.some((o) => o.value === v))
  if (question.type === 'single') return valid.slice(-1)

  const exclusive = new Set(
    question.options.filter((o) => o.exclusive).map((o) => o.value),
  )
  const result: string[] = []
  for (const value of valid) {
    if (exclusive.has(value)) {
      result.length = 0
      result.push(value)
      continue
    }
    for (let i = result.length - 1; i >= 0; i--) {
      if (exclusive.has(result[i])) result.splice(i, 1)
    }
    if (!result.includes(value)) result.push(value)
  }
  return result
}

// Sections shown to the user while answering. Kept separate from the content's
// internal `section` field, which groups by scoring purpose, not reading order.
// Labels come from the UI dictionary as `group.<id>`.
export type GroupId = 'basics' | 'about' | 'money' | 'worries' | 'crypto'

export const QUESTION_GROUPS: { id: GroupId; ids: string[] }[] = [
  { id: 'basics', ids: ['pm', 'email_mfa', 'sms_money', 'updates', 'device_backup'] },
  { id: 'about', ids: ['past_incidents', 'incident_recent', 'family', 'travel', 'public_profile', 'at_risk'] },
  { id: 'money', ids: ['money_accounts', 'invest_size', 'money_mfa', 'money_alerts'] },
  { id: 'worries', ids: ['worries'] },
  { id: 'crypto', ids: ['crypto_holdings', 'crypto_where', 'backup', 'seed_handling', 'seed_where', 'verify', 'passphrase'] },
]

export function questionGroup(questionId: string, locale: Locale = getLocale()): string | undefined {
  const group = QUESTION_GROUPS.find((g) => g.ids.includes(questionId))
  return group && t(`group.${group.id}`, undefined, locale)
}

// The sections that currently have at least one visible question, in order.
export function visibleGroups(
  answers: Answers,
  locale: Locale = getLocale(),
): { id: GroupId; label: string; questions: Question[] }[] {
  const qs = visibleQuestions(answers, locale)
  return QUESTION_GROUPS.map((g) => ({
    id: g.id,
    label: t(`group.${g.id}`, undefined, locale),
    questions: qs.filter((q) => g.ids.includes(q.id)),
  })).filter((g) => g.questions.length > 0)
}
