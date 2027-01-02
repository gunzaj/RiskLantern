import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import type { Answers as AnswerMap, Question } from '../lib/types'
import { normalizeSelection, relevantAnswers, visibleGroups } from '../lib/questions'
import { clearAnswersDraft, commitAnswers, load, loadAnswersDraft, saveAnswersDraft } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Button, Logo } from '../components/ui'
import { Icon } from '../components/Icon'
import { AnswerQuestion } from '../components/AnswerQuestion'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { prefersReducedMotion } from '../lib/motion'
import { toast } from '../lib/toast'
import '../styles/assessment.css'
import '../styles/answers.css'

// The picks that count for a question: saved values the question still offers.
// A value can be saved but no longer offered (an answer hidden because it would
// contradict an earlier one), and then the question reads as unanswered.
function picked(question: Question, answers: AnswerMap): string[] {
  const offered = new Set(question.options.map((o) => o.value))
  return (answers[question.id] ?? []).filter((v) => offered.has(v))
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((v) => b.includes(v))

// Every question and its answer on one page, for changing a saved plan without
// stepping through the assessment again. Follow-up questions appear and
// disappear as the answers that gate them change.
//
// Edits are never lost silently: they are kept as a draft on every change, so
// going back to the plan (or closing the tab) and returning brings them back.
// The only way to drop them is the button that says so.
export default function Answers() {
  const { t, locale } = useT()
  const navigate = useNavigate()
  const location = useLocation()
  const [saved] = useState(() => load().answers)
  const [draft] = useState(() => loadAnswersDraft())
  const [answers, setAnswers] = useState<AnswerMap>(draft ?? saved)
  usePageTitle(t('answers.title'))

  const groups = useMemo(() => visibleGroups(answers, locale), [answers, locale])
  const questions = useMemo(() => groups.flatMap((g) => g.questions), [groups])
  const before = useMemo(() => {
    const qs = visibleGroups(saved, locale).flatMap((g) => g.questions)
    return new Map(qs.map((q) => [q.id, picked(q, saved)]))
  }, [saved, locale])

  const mustAnswer = (q: Question) => q.type === 'multi' || !!q.required
  const missing = questions.filter((q) => mustAnswer(q) && picked(q, answers).length === 0)
  // Counts answers changed on screen, not follow-up questions that dropped out.
  const changed = questions.filter((q) => {
    const was = before.get(q.id)
    return was ? !sameSet(was, picked(q, answers)) : picked(q, answers).length > 0
  }).length

  // Say so when earlier, unsaved edits were brought back.
  const [restored] = useState(() => draft !== null && changed > 0)
  useEffect(() => {
    if (restored) toast(t('answers.restored'))
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Arriving for one question (the plan asks "where did you type them?"):
  // bring it into view.
  const focus = (location.state as { focus?: string } | null)?.focus
  useEffect(() => {
    if (!focus) return
    const el = document.getElementById(`q-${focus}`)
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
    el?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true })
  }, [focus])

  useEffect(() => {
    if (changed > 0) saveAnswersDraft(answers)
    else clearAnswersDraft()
  }, [answers, changed])

  if (Object.keys(saved).length === 0) return <Navigate to="/assessment" replace />

  function toggle(q: Question, value: string) {
    const current = picked(q, answers)
    const has = current.includes(value)
    let next: string[]
    if (q.type === 'multi') next = normalizeSelection(q, has ? current.filter((v) => v !== value) : [...current, value])
    // An optional single-choice answer can be cleared by tapping it again.
    else next = has && !q.required ? [] : [value]
    setAnswers({ ...answers, [q.id]: next })
  }

  // Answers to questions that are hidden right now are kept, as the assessment
  // does, so they return if the answer that hides them is changed back.
  function saveAll() {
    const cleaned = { ...answers }
    for (const q of questions) cleaned[q.id] = picked(q, answers)
    // Finished tasks keep their points; the plan page says what changed.
    commitAnswers(cleaned, locale)
    clearAnswersDraft()
    navigate('/plan')
  }

  const relevant = relevantAnswers(answers)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-5 pt-4 sm:px-6">
        {/* Going back keeps any edits as a draft; it never discards them. */}
        <Link to="/plan" className="link">
          <Icon name="arrowLeft" className="icon-sm" />
          {t('answers.backToPlan')}
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguagePicker />
          <Logo className="h-6 w-6" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-10 sm:px-6">
        <h1 className="mt-6 text-h1 font-extrabold">{t('answers.title')}</h1>
        <p className="mt-2 text-muted">{t('answers.lead')}</p>

        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`ans-${g.id}`} className="mt-9">
            <h2 id={`ans-${g.id}`} className="text-h2 font-extrabold">
              {g.label}
            </h2>
            {g.questions.map((q) => {
              const values = picked(q, answers)
              const isMissing = mustAnswer(q) && values.length === 0
              const isNew = !before.has(q.id)
              return (
                <AnswerQuestion
                  key={q.id}
                  q={q}
                  values={values}
                  missing={isMissing}
                  isNew={isNew}
                  onToggle={(value) => toggle(q, value)}
                />
              )
            })}
          </section>
        ))}

        <p className="mt-8">
          <Link to="/assessment" state={{ edit: true }} className="link link-accent">
            {t('answers.oneByOne')}
          </Link>
        </p>
      </main>

      <footer className="ans-bar glass">
        <div className="ans-bar-in">
          <p className="ans-status num" role="status">
            {missing.length > 0 ? (
              // Tapping the count jumps to the first question that needs an answer.
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(`q-${missing[0].id}`)
                    ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })
                }
                className="ans-missing"
              >
                {t('answers.missing', { n: missing.length })}
              </button>
            ) : changed > 0 ? (
              t('answers.changes', { n: changed })
            ) : (
              t('answers.noChanges')
            )}
          </p>
          <div className="flex gap-2.5">
            {/* With edits on the page this button says what it does. */}
            <Link to="/plan" onClick={() => clearAnswersDraft()} className="btn btn-secondary">
              {changed > 0 ? t('answers.discard') : t('answers.cancel')}
            </Link>
            <Button onClick={saveAll} disabled={missing.length > 0 || Object.keys(relevant).length === 0}>
              <span className="sm:hidden">{t('answers.saveShort')}</span>
              <span className="max-sm:hidden">{t('answers.save')}</span>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
