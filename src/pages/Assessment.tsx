import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Answers } from '../lib/types'
import { visibleQuestions } from '../lib/questions'
import { clearDraft, loadDraft, saveDraft } from '../lib/storage'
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
  const [answers, setAnswers] = useState<Answers>(() => {
    const fromNav = (location.state as { answers?: Answers } | null)?.answers
    return fromNav ?? loadDraft()
  })
  const [step, setStep] = useState(() => {
    const fromNav = (location.state as { answers?: Answers } | null)?.answers
    return firstUnansweredStep(fromNav ?? loadDraft())
  })

  useEffect(() => {
    saveDraft(answers)
  }, [answers])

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
      next = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value]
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
  const canContinue = question.type === 'multi' ? currentValues.length > 0 : true

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-6 pt-6">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={back}
            className="rounded-full px-3 py-1.5 text-sm text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 font-display text-sm font-extrabold tracking-tight text-stone-400 transition-colors hover:text-ink"
          >
            <Logo className="h-5 w-5" /> risk<span className="not-italic text-lantern-600">lantern</span>
          </button>
        </div>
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
        <p className="mt-2 text-right font-data text-[11px] uppercase tracking-[0.14em] text-smoke">
          question {Math.min(safeStep + 1, total)} of ~{total}
        </p>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pb-16">
        <div key={question.id} className="animate-[fadeIn_0.25s_ease-out] pt-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{question.title}</h2>
          {question.help && (
            <p className="mt-2 leading-relaxed text-stone-500">{question.help}</p>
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
                      : 'border-ink/10 bg-white hover:border-ink/25'
                  }`}
                >
                  {opt.emoji && <span className="text-2xl" aria-hidden="true">{opt.emoji}</span>}
                  <span className="flex-1">
                    <span className="block font-medium">{opt.label}</span>
                    {opt.hint && (
                      <span className="block text-xs text-stone-400">{opt.hint}</span>
                    )}
                  </span>
                  <span
                    className={`grid h-[21px] w-[21px] shrink-0 place-items-center rounded-md border-[1.5px] transition-colors ${
                      selected ? 'border-lantern-500 bg-lantern-400' : 'border-ink/20 bg-white'
                    }`}
                  >
                    {selected && (
                      <svg viewBox="0 0 14 14" className="h-3 w-3 overflow-visible">
                        <path
                          d="M2 7.4 5.6 11 12 3.4"
                          fill="none"
                          stroke="#191714"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <p className="text-xs text-stone-400">
              {question.type === 'multi' ? 'Pick all that apply' : ' '}
            </p>
            {isLast ? (
              <Button onClick={finish} disabled={!canContinue} className="px-8 py-3 text-base">
                Show my plan ✨
              </Button>
            ) : (
              <Button onClick={advance} disabled={!canContinue}>
                Continue →
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
