import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import type { Answers as AnswerMap, Question } from '../lib/types'
import { normalizeSelection, relevantAnswers, visibleGroups } from '../lib/questions'
import { load, save } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Button, Logo } from '../components/ui'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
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
export default function Answers() {
  const { t, locale } = useT()
  const navigate = useNavigate()
  const [saved] = useState(() => load().answers)
  const [answers, setAnswers] = useState<AnswerMap>(saved)
  usePageTitle(t('answers.title'))

  const groups = useMemo(() => visibleGroups(answers, locale), [answers, locale])
  const questions = useMemo(() => groups.flatMap((g) => g.questions), [groups])
  const before = useMemo(() => {
    const qs = visibleGroups(saved, locale).flatMap((g) => g.questions)
    return new Map(qs.map((q) => [q.id, picked(q, saved)]))
  }, [saved, locale])

  if (Object.keys(saved).length === 0) return <Navigate to="/assessment" replace />

  const mustAnswer = (q: Question) => q.type === 'multi' || !!q.required
  const missing = questions.filter((q) => mustAnswer(q) && picked(q, answers).length === 0)
  // Counts answers changed on screen, not follow-up questions that dropped out.
  const changed = questions.filter((q) => {
    const was = before.get(q.id)
    return was ? !sameSet(was, picked(q, answers)) : picked(q, answers).length > 0
  }).length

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
    navigate('/plan')
  }

  // Arrow keys move between the answers of one question, as in a radio group.
  function onKeys(e: React.KeyboardEvent<HTMLDivElement>) {
    const delta =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (delta === 0) return
    const buttons = [...e.currentTarget.querySelectorAll<HTMLElement>('button')]
    const at = buttons.indexOf(document.activeElement as HTMLElement)
    if (at === -1) return
    e.preventDefault()
    buttons[(at + delta + buttons.length) % buttons.length].focus()
  }

  const relevant = relevantAnswers(answers)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 pt-6">
        <button
          onClick={() => navigate('/plan')}
          className="-ml-3 min-h-11 rounded-full px-3 text-sm text-muted transition-colors hover:bg-stone-100 hover:text-ink"
        >
          {t('answers.backToPlan')}
        </button>
        <div className="flex items-center gap-4">
          <LanguagePicker />
          <Logo className="h-5 w-5" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pb-10">
        <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">{t('answers.title')}</h1>
        <p className="mt-2 leading-relaxed text-muted">{t('answers.lead')}</p>

        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`ans-${g.id}`} className="mt-9">
            <h2 id={`ans-${g.id}`} className="ans-group">
              {g.label}
            </h2>
            {g.questions.map((q) => {
              const values = picked(q, answers)
              const isMissing = mustAnswer(q) && values.length === 0
              const isNew = !before.has(q.id)
              return (
                <div key={q.id} id={`q-${q.id}`} className={`ans-q ${isMissing ? 'missing' : ''} ${isNew ? 'new' : ''}`}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-semibold leading-snug">{q.title}</h3>
                    {isNew && <span className="ans-new">{t('answers.new')}</span>}
                  </div>
                  <p className={`mt-0.5 text-xs ${isMissing ? 'font-semibold text-lantern-700' : 'text-muted'}`}>
                    {isMissing
                      ? t('answers.pick')
                      : q.type === 'multi'
                        ? t('assessment.hintMulti')
                        : q.required
                          ? t('assessment.hintRequired')
                          : t('assessment.hintSingle')}
                  </p>
                  <div
                    className="mt-3 grid gap-2 sm:grid-cols-2"
                    role={q.type === 'multi' ? 'group' : 'radiogroup'}
                    aria-label={q.title}
                    onKeyDown={onKeys}
                  >
                    {q.options.map((opt) => {
                      const on = values.includes(opt.value)
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role={q.type === 'multi' ? 'checkbox' : 'radio'}
                          aria-checked={on}
                          onClick={() => toggle(q, opt.value)}
                          className={`ans-opt ${on ? 'on' : ''}`}
                        >
                          {opt.emoji && (
                            <span aria-hidden="true" className="text-lg">
                              {opt.emoji}
                            </span>
                          )}
                          <span className="flex-1">
                            <span className="block text-sm font-medium leading-snug">{opt.label}</span>
                            {opt.hint && <span className="block text-xs text-muted">{opt.hint}</span>}
                          </span>
                          <span aria-hidden="true" className={`ans-mark ${q.type === 'multi' ? 'box' : ''}`} />
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </section>
        ))}

        <p className="mt-8 text-center text-sm">
          <button
            onClick={() => navigate('/assessment', { state: { edit: true } })}
            className="min-h-11 font-medium text-muted underline decoration-dotted underline-offset-4 hover:text-ink"
          >
            {t('answers.oneByOne')}
          </button>
        </p>
      </main>

      <div className="ans-bar">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <p className="text-sm text-muted" role="status">
            {missing.length > 0 ? (
              // Tapping the count jumps to the first question that needs an answer.
              <button
                onClick={() =>
                  document.getElementById(`q-${missing[0].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                className="min-h-11 font-semibold text-lantern-700 underline decoration-dotted underline-offset-4"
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
            <Button variant="secondary" onClick={() => navigate('/plan')}>
              {t('answers.cancel')}
            </Button>
            <Button onClick={saveAll} disabled={missing.length > 0 || Object.keys(relevant).length === 0}>
              {t('answers.save')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
