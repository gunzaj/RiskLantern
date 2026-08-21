import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QUESTIONS } from '../content/questions'
import type { Answers, Question } from '../lib/types'
import { Button, Logo } from '../components/ui'

function visibleQuestions(answers: Answers): Question[] {
  return QUESTIONS.filter((q) => !q.showIf || q.showIf(answers))
}

export default function Assessment() {
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)

  const questions = useMemo(() => visibleQuestions(answers), [answers])
  const question = questions[step]
  const total = questions.length
  const progress = Math.round((step / total) * 100)

  const currentValues = question ? (answers[question.id] ?? []) : []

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
    setAnswers((a) => ({ ...a, [question.id]: next }))
  }

  function advance() {
    if (!question) return
    // Re-derive visible list with the newest answers before moving on.
    const qs = visibleQuestions({ ...answers })
    const idx = qs.findIndex((q) => q.id === question.id)
    if (idx + 1 < qs.length) setStep(idx + 1)
    else navigate('/plan', { state: { answers } })
  }

  function back() {
    if (step > 0) setStep(step - 1)
    else navigate('/')
  }

  function finish() {
    navigate('/plan', { state: { answers } })
  }

  if (!question) return null

  const isLast =
    visibleQuestions({ ...answers }).findIndex((q) => q.id === question.id) === total - 1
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
            className="flex items-center gap-1.5 text-sm font-semibold text-stone-400 hover:text-stone-700"
          >
            <Logo className="h-5 w-5" /> RiskLantern
          </button>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-stone-200/70">
          <div
            className="h-full rounded-full bg-lantern-400 transition-all duration-300"
            style={{ width: `${Math.max(progress, 4)}%` }}
          />
        </div>
        <p className="mt-2 text-right text-xs text-stone-400">
          question {Math.min(step + 1, total)} of ~{total}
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
              return (
                <button
                  key={opt.value}
                  onClick={() => select(opt.value, question.type)}
                  aria-pressed={selected}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
                    selected
                      ? 'border-lantern-400 bg-lantern-50 ring-1 ring-lantern-300'
                      : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                  <span className="flex-1">
                    <span className="block font-medium">{opt.label}</span>
                    {opt.hint && (
                      <span className="block text-xs text-stone-400">{opt.hint}</span>
                    )}
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected
                        ? 'border-lantern-500 bg-lantern-500 text-white'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {selected && (
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                        <path
                          d="M2 6l3 3 5-6"
                          stroke="currentColor"
                          strokeWidth="2"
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
