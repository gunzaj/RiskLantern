import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Answers } from '../lib/types'
import { normalizeSelection, visibleGroups, visibleQuestions } from '../lib/questions'
import { clearDraft, loadDraft, saveDraft } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Button, Logo } from '../components/ui'

// Resume where the user left off: first visible question with no answer yet.
// A returning editor with complete answers lands on the last question.
function firstUnansweredStep(answers: Answers): number {
  const qs = visibleQuestions(answers)
  const idx = qs.findIndex((q) => (answers[q.id] ?? []).length === 0)
  return idx === -1 ? Math.max(qs.length - 1, 0) : idx
}

export default function Assessment() {
  const navigate = useNavigate()
  const location = useLocation()
  const navState = location.state as { answers?: Answers; edit?: boolean } | null
  const [answers, setAnswers] = useState<Answers>(() => {
    return navState?.answers ?? loadDraft()
  })
  const [step, setStep] = useState(() => {
    // Editing from the plan starts at the beginning so the user can review and
    // change any answer, rather than landing on the last question.
    if (navState?.edit) return 0
    return firstUnansweredStep(navState?.answers ?? loadDraft())
  })

  useEffect(() => {
    saveDraft(answers)
  }, [answers])

  usePageTitle('Assessment')
  const questions = useMemo(() => visibleQuestions(answers), [answers])
  // Step can drift if a showIf question disappears (e.g. going back and
  // changing a gating answer), so clamp it to the current visible list.
  const safeStep = Math.min(step, Math.max(0, questions.length - 1))
  const question = questions[safeStep]
  const total = questions.length
  const progress = total > 0 ? Math.round((safeStep / total) * 100) : 0

  const currentValues = question ? (answers[question.id] ?? []) : []

  // Move to the next visible question (or finish) given a possibly-updated
  // answers object, so callers can advance in the same tick they answer.
  function goToQuestion(from: Answers) {
    if (!question) return
    const qs = visibleQuestions(from)
    const idx = qs.findIndex((q) => q.id === question.id)
    if (idx + 1 < qs.length) setStep(idx + 1)
    else {
      clearDraft()
      navigate('/plan', { state: { answers: from } })
    }
  }

  function select(value: string, mode: 'single' | 'multi') {
    if (!question) return
    let next: string[]
    if (mode === 'single') {
      next = [value]
    } else {
      const candidate = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value]
      next = normalizeSelection(question, candidate)
    }
    const nextAnswers: Answers = { ...answers, [question.id]: next }
    setAnswers(nextAnswers)
    // Single-choice answers are complete by definition — move on immediately.
    if (mode === 'single') goToQuestion(nextAnswers)
  }

  function advance() {
    goToQuestion(answers)
  }

  function back() {
    const qs = visibleQuestions(answers)
    const idx = qs.findIndex((q) => q.id === question.id)
    if (idx > 0) setStep(idx - 1)
    else navigate('/')
  }

  function finish() {
    clearDraft()
    navigate('/plan', { state: { answers } })
  }

  if (!question) return null

  const isLast = safeStep === total - 1
  const groups = visibleGroups(answers)
  const groupIndex = groups.findIndex((g) => g.questions.some((q) => q.id === question.id))
  const group = groups[groupIndex]
  const groupPosition = (group?.questions.findIndex((q) => q.id === question.id) ?? 0) + 1
  const isSingle = question.type === 'single'
  // A single-choice question with no pick yet can be skipped; say so.
  const skipping = isSingle && currentValues.length === 0
  const canContinue = question.type === 'multi' ? currentValues.length > 0 : true

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-6 pt-6">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={back}
            className="-ml-3 min-h-11 rounded-full px-3 text-sm text-muted transition-colors hover:bg-stone-100 hover:text-ink"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex min-h-11 items-center gap-1.5 font-display text-sm font-extrabold tracking-tight text-muted transition-colors hover:text-ink"
            aria-label="RiskLantern home"
          >
            <Logo className="h-5 w-5" />
            <span>
              risk<span className="not-italic text-lantern-600">lantern</span>
            </span>
          </button>
        </div>
        <ol className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Sections">
          {groups.map((g, i) => (
            <li
              key={g.label}
              aria-current={i === groupIndex ? 'step' : undefined}
              className={i === groupIndex ? 'font-semibold text-ink' : 'text-muted'}
            >
              {i < groupIndex && <span aria-hidden="true">✓ </span>}
              {g.label}
            </li>
          ))}
        </ol>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-stone-200/70"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Assessment progress"
        >
          <div
            className="h-full rounded-full bg-lantern-400 transition-all duration-300"
            style={{ width: `${Math.max(progress, 4)}%` }}
          />
        </div>
        <p className="mt-2 flex justify-between font-data text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>
            {group?.label} · {groupPosition} of {group?.questions.length}
          </span>
          <span>
            question {Math.min(safeStep + 1, total)} of ~{total}
          </span>
        </p>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pb-16">
        <div key={question.id} className="animate-[fadeIn_0.25s_ease-out] pt-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{question.title}</h2>
          {question.help && (
            <p className="mt-2 leading-relaxed text-muted">{question.help}</p>
          )}

          <div
            className={`mt-8 grid gap-3 ${
              question.type === 'multi' ? 'sm:grid-cols-2' : 'grid-cols-1'
            }`}
            role={question.type === 'multi' ? 'group' : 'radiogroup'}
            aria-label={question.title}
          >
            {question.options.map((opt) => {
              const selected = currentValues.includes(opt.value)
              const role = question.type === 'multi' ? 'checkbox' : 'radio'
              return (
                <button
                  key={opt.value}
                  onClick={() => select(opt.value, question.type)}
                  role={role}
                  aria-checked={selected}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
                    selected
                      ? 'border-lantern-400 bg-lantern-50/60 ring-1 ring-lantern-200'
                      : 'border-ink/10 bg-surface hover:border-ink/25'
                  }`}
                >
                  {opt.emoji && <span className="text-2xl" aria-hidden="true">{opt.emoji}</span>}
                  <span className="flex-1">
                    <span className="block font-medium">{opt.label}</span>
                    {opt.hint && (
                      <span className="block text-xs text-muted">{opt.hint}</span>
                    )}
                  </span>
                  {isSingle ? (
                    <span
                      aria-hidden="true"
                      className={`grid h-[21px] w-[21px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${
                        selected ? 'border-lantern-500' : 'border-control bg-surface'
                      }`}
                    >
                      {selected && <span className="h-[11px] w-[11px] rounded-full bg-lantern-500" />}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`grid h-[21px] w-[21px] shrink-0 place-items-center rounded-md border-[1.5px] transition-colors ${
                        selected ? 'border-lantern-500 bg-lantern-400' : 'border-control bg-surface'
                      }`}
                    >
                      {selected && (
                        <svg viewBox="0 0 14 14" className="h-3 w-3 overflow-visible">
                          <path
                            d="M2 7.4 5.6 11 12 3.4"
                            fill="none"
                            stroke="var(--color-on-accent)"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-xs text-muted">
              {isSingle ? 'Pick one, or skip if it doesn’t apply' : 'Pick all that apply'}
            </p>
            {isLast ? (
              <Button onClick={finish} disabled={!canContinue} className="px-8 py-3 text-base">
                {skipping ? 'Skip & show my plan' : 'Show my plan'}
              </Button>
            ) : (
              <Button
                onClick={advance}
                disabled={!canContinue}
                variant={skipping ? 'secondary' : 'primary'}
              >
                {skipping ? 'Skip →' : 'Continue →'}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
