import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import type { Answers as AnswerMap, Question } from '../lib/types'
import { normalizeSelection, relevantAnswers, visibleGroups } from '../lib/questions'
import { clearAnswersDraft, load, loadAnswersDraft, save, saveAnswersDraft } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Button, Logo } from '../components/ui'
import { Icon } from '../components/Icon'
import { Check } from '../components/Check'
import { LanguagePicker } from '../components/LanguagePicker'
import { ThemeToggle } from '../components/ThemeToggle'
import { useT } from '../i18n'
import { prefersReducedMotion } from '../lib/motion'
import { toast } from '../lib/toast'
import { onRovingKeys, rovingStart } from '../lib/useRoving'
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
    save({ answers: cleaned, done: load().done })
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
          <ThemeToggle />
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
              const tabStop = rovingStart(q.options.map((o) => values.includes(o.value)))
              return (
                <div key={q.id} id={`q-${q.id}`} className={`ans-q${isMissing ? ' missing' : ''}${isNew ? ' new' : ''}`}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-sans text-body font-semibold tracking-normal">{q.title}</h3>
                    {isNew && <span className="chip chip-accent">{t('answers.new')}</span>}
                  </div>
                  <p className={`mt-0.5 text-meta ${isMissing ? 'font-semibold text-accent-text' : 'text-muted'}`}>
                    {isMissing
                      ? t('answers.pick')
                      : q.type === 'multi'
                        ? t('assessment.hintMulti')
                        : q.required
                          ? t('assessment.hintRequired')
                          : t('assessment.hintSingle')}
                  </p>
                  {/* One tab stop for the whole question; arrows move inside it. */}
                  <div
                    className="mt-3 grid gap-2 sm:grid-cols-2"
                    role={q.type === 'multi' ? 'group' : 'radiogroup'}
                    aria-label={q.title}
                    onKeyDown={onRovingKeys}
                  >
                    {q.options.map((opt, oi) => {
                      const on = values.includes(opt.value)
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role={q.type === 'multi' ? 'checkbox' : 'radio'}
                          aria-checked={on}
                          data-roving
                          tabIndex={oi === tabStop ? 0 : -1}
                          onClick={() => toggle(q, opt.value)}
                          className={`ans-opt${on ? ' is-on' : ''}`}
                        >
                          {opt.icon && <Icon name={opt.icon} className="ans-icon" />}
                          <span className="min-w-0 flex-1">
                            <span className="block text-meta font-medium">{opt.label}</span>
                            {opt.hint && <span className="block text-caption text-muted">{opt.hint}</span>}
                          </span>
                          {q.type === 'multi' ? (
                            <Check checked={on} />
                          ) : (
                            <span aria-hidden="true" className={`radio-dot${on ? ' is-checked' : ''}`} />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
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

      <div className="ans-bar glass">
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
      </div>
    </div>
  )
}
