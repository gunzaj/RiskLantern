import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Answers } from '../lib/types'
import { normalizeSelection, visibleGroups, visibleQuestions } from '../lib/questions'
import { clearDraft, load, loadDraft, loadFull, save, saveDraft } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Button, Logo } from '../components/ui'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { BuildScreen, type BuildFacts } from '../components/BuildScreen'
import { buildPlan } from '../lib/engine'
import { prefersReducedMotion } from '../lib/motion'
import '../styles/assessment.css'

// Single-choice answers advance on their own; this beat lets the pick register.
const ADVANCE_MS = 380

function ripple(btn: HTMLElement, e: React.MouseEvent) {
  if (prefersReducedMotion()) return
  const r = btn.getBoundingClientRect()
  const keyboard = e.detail === 0 && !e.clientX
  const s = document.createElement('span')
  s.className = 'ripple'
  s.style.left = `${keyboard ? r.width / 2 : e.clientX - r.left}px`
  s.style.top = `${keyboard ? r.height / 2 : e.clientY - r.top}px`
  btn.appendChild(s)
  s.addEventListener('animationend', () => s.remove())
}

// Category words like "authenticator app" mean nothing to many people, but they
// know the name of the app on their phone. The hint shows two or three names;
// this opens the longer list without crowding the card for everyone else.
function OptionExamples({ label, examples }: { label: string; examples: string[] }) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="px-4 pb-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="-ml-1 flex min-h-8 items-center gap-1 rounded-md px-1 text-xs font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-lantern-500"
      >
        <span className="underline decoration-dotted underline-offset-4">
          {open ? t('assessment.examples.hide') : t('assessment.examples.show')}
        </span>
        <span aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <ul
          id={id}
          aria-label={t('assessment.examples.label', { label })}
          className="mt-1 flex flex-wrap gap-1.5"
        >
          {examples.map((name) => (
            <li
              key={name}
              className="rounded-full border border-ink/10 bg-surface px-2 py-0.5 text-xs text-ink"
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Resume where the user left off: first visible question with no answer yet.
// A returning editor with complete answers lands on the last question.
function firstUnansweredStep(answers: Answers): number {
  const qs = visibleQuestions(answers)
  const idx = qs.findIndex((q) => (answers[q.id] ?? []).length === 0)
  return idx === -1 ? Math.max(qs.length - 1, 0) : idx
}

export default function Assessment() {
  const { t, locale } = useT()
  const navigate = useNavigate()
  const location = useLocation()
  // Router state only carries the edit flag. The answers themselves are read
  // from storage, so nothing personal lingers in browser history after an erase.
  const [initial] = useState(() => {
    const saved = (location.state as { edit?: boolean } | null)?.edit ? load().answers : {}
    const editing = Object.keys(saved).length > 0
    return { editing, answers: editing ? saved : loadDraft() }
  })
  const [answers, setAnswers] = useState<Answers>(initial.answers)
  // Editing from the plan starts at the beginning so the user can review and
  // change any answer, rather than landing on the last question.
  const [step, setStep] = useState(() => (initial.editing ? 0 : firstUnansweredStep(initial.answers)))

  const [dir, setDir] = useState<1 | -1>(1)
  const [building, setBuilding] = useState<BuildFacts | null>(null)
  // Shown above the first question of a new section: what was just finished.
  const [sectionNote, setSectionNote] = useState<{ forId: string; group: string; minutes: number } | null>(null)
  const emberRef = useRef<HTMLSpanElement>(null)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    saveDraft(answers)
  }, [answers])

  useEffect(() => () => clearTimeout(advanceTimer.current), [])

  useEffect(() => {
    const e = emberRef.current
    if (!e) return
    e.classList.remove('pulse')
    void e.offsetWidth
    e.classList.add('pulse')
  }, [step])

  usePageTitle(t('assessment.title'))
  const questions = useMemo(() => visibleQuestions(answers, locale), [answers, locale])
  // Step can drift if a showIf question disappears (e.g. going back and
  // changing a gating answer), so clamp it to the current visible list.
  const safeStep = Math.min(step, Math.max(0, questions.length - 1))
  const question = questions[safeStep]
  const total = questions.length
  const currentValues = question ? (answers[question.id] ?? []) : []
  // An answered question counts, so the bar moves on the pick and the last
  // question can reach 100%.
  const progress =
    total > 0 ? Math.round(((safeStep + (currentValues.length > 0 ? 1 : 0)) / total) * 100) : 0

  // Move to the next visible question (or finish) given a possibly-updated
  // answers object, so callers can advance in the same tick they answer.
  function goToQuestion(from: Answers) {
    if (!question) return
    const qs = visibleQuestions(from)
    const idx = qs.findIndex((q) => q.id === question.id)
    clearTimeout(advanceTimer.current)
    if (idx + 1 < qs.length) {
      const groups = visibleGroups(from, locale)
      const groupOf = (id: string) => groups.find((g) => g.questions.some((q) => q.id === id))
      const finished = groupOf(question.id)
      const next = qs[idx + 1]
      // About twelve seconds a question, rounded up to whole minutes.
      const minutes = Math.max(1, Math.ceil(((qs.length - idx - 1) * 12) / 60))
      setSectionNote(
        finished && finished !== groupOf(next.id) ? { forId: next.id, group: finished.label, minutes } : null,
      )
      setDir(1)
      setStep(idx + 1)
    } else {
      setAnswers(from)
      startBuild(from)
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
    if (mode === 'single') {
      clearTimeout(advanceTimer.current)
      advanceTimer.current = setTimeout(
        () => goToQuestion(nextAnswers),
        prefersReducedMotion() ? 0 : ADVANCE_MS,
      )
    }
  }

  function advance() {
    goToQuestion(answers)
  }

  function back() {
    const qs = visibleQuestions(answers)
    const idx = qs.findIndex((q) => q.id === question.id)
    clearTimeout(advanceTimer.current)
    if (idx > 0) {
      setSectionNote(null)
      setDir(-1)
      setStep(idx - 1)
    } else navigate('/')
  }

  // The finished answers go straight into the plan store (keeping any progress
  // already made), so the plan page never depends on what the router carries.
  function startBuild(final: Answers) {
    clearDraft()
    save({ answers: final, done: load().done })
    // The build screen shows what the plan really holds.
    const plan = buildPlan(final, locale, { full: loadFull() })
    setBuilding({
      risks: Math.min(3, plan.threats.length),
      steps: plan.actions.length,
      // Three pieces of common advice are always on the skip list.
      skips: 3 + plan.skipped.length,
    })
  }

  function finish() {
    clearTimeout(advanceTimer.current)
    startBuild(answers)
  }

  if (building) {
    return <BuildScreen facts={building} onDone={() => navigate('/plan', { replace: true })} />
  }

  if (!question) return null

  const isLast = safeStep === total - 1
  const groups = visibleGroups(answers, locale)
  const groupIndex = groups.findIndex((g) => g.questions.some((q) => q.id === question.id))
  const group = groups[groupIndex]
  const groupPosition = (group?.questions.findIndex((q) => q.id === question.id) ?? 0) + 1
  const isSingle = question.type === 'single'
  // A single-choice question with no pick yet can be skipped; say so.
  const mustAnswer = question.type === 'multi' || !!question.required
  const skipping = isSingle && !question.required && currentValues.length === 0
  const canContinue = mustAnswer ? currentValues.length > 0 : true

  // Arrow keys move between answers, as in a native radio group. They only
  // move focus: picking still takes Space or Enter, because a single-choice
  // pick advances to the next question.
  function onOptionKeys(e: React.KeyboardEvent<HTMLDivElement>) {
    const delta =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (delta === 0) return
    const buttons = [...e.currentTarget.querySelectorAll<HTMLElement>('.opt-btn')]
    const at = buttons.indexOf(document.activeElement as HTMLElement)
    if (at === -1) return
    e.preventDefault()
    buttons[(at + delta + buttons.length) % buttons.length].focus()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-6 pt-6">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={back}
            className="-ml-3 min-h-11 rounded-full px-3 text-sm text-muted transition-colors hover:bg-stone-100 hover:text-ink"
          >
            {t('assessment.back')}
          </button>
          <div className="flex items-center gap-4">
            <LanguagePicker />
            <button
              onClick={() => navigate('/')}
              className="flex min-h-11 items-center gap-1.5 font-display text-sm font-extrabold tracking-tight text-muted transition-colors hover:text-ink"
              aria-label={t('brand.home')}
            >
              <Logo className="h-5 w-5" />
              <span>
                risk<span className="not-italic text-lantern-600">lantern</span>
              </span>
            </button>
          </div>
        </div>
        <ol className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label={t('assessment.sections')}>
          {groups.map((g, i) => (
            <li
              key={g.id}
              aria-current={i === groupIndex ? 'step' : undefined}
              className={i === groupIndex ? 'font-semibold text-ink' : 'text-muted'}
            >
              {i < groupIndex && <span aria-hidden="true" className="a-tick">✓ </span>}
              {g.label}
            </li>
          ))}
        </ol>
        <div
          className="a-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t('assessment.progress')}
        >
          <div className="a-fill" style={{ width: `${Math.max(progress, 4)}%` }} />
          <span ref={emberRef} className="a-ember" style={{ left: `${Math.max(progress, 4)}%` }} />
        </div>
        <p className="mt-2 flex justify-between font-data text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>
            {t('assessment.groupPos', {
              group: group?.label ?? '',
              n: groupPosition,
              total: group?.questions.length ?? 0,
            })}
          </span>
          <span>{t('assessment.questionOf', { n: Math.min(safeStep + 1, total), total })}</span>
        </p>
      </header>

      <main className="a-main mx-auto w-full max-w-2xl flex-1 px-6 pb-16">
        <div key={question.id} className={`pt-8 ${dir === 1 ? 'q-next' : 'q-prev'}`}>
          {sectionNote?.forId === question.id && (
            <p className="sec-note" role="status">
              <i aria-hidden="true">✓</i>
              {t('assessment.sectionDone', { group: sectionNote.group })}
              <span>· {t('assessment.minLeft', { n: sectionNote.minutes })}</span>
            </p>
          )}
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
            onKeyDown={onOptionKeys}
          >
            {question.options.map((opt, oi) => {
              const selected = currentValues.includes(opt.value)
              const role = question.type === 'multi' ? 'checkbox' : 'radio'
              return (
                // The card is a wrapper, not the button itself, so the examples
                // toggle can sit inside it without nesting one button in another.
                <div
                  key={opt.value}
                  style={{ '--i': oi } as React.CSSProperties}
                  className={`opt flex flex-col rounded-2xl border ${
                    selected
                      ? 'border-lantern-400 bg-lantern-50/60 ring-1 ring-lantern-200'
                      : 'border-ink/10 bg-surface hover:border-ink/25'
                  }`}
                >
                <button
                  onClick={(e) => {
                    ripple(e.currentTarget, e)
                    select(opt.value, question.type)
                  }}
                  role={role}
                  aria-checked={selected}
                  className="opt-btn relative flex w-full flex-1 items-center gap-4 overflow-hidden rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500"
                >
                  {opt.emoji && <span className="opt-emoji text-2xl" aria-hidden="true">{opt.emoji}</span>}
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
                      <span className="opt-dot h-[11px] w-[11px] rounded-full bg-lantern-500" />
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
                            className="opt-check"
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
                {opt.examples && opt.examples.length > 0 && (
                  <OptionExamples label={opt.label} examples={opt.examples} />
                )}
                </div>
              )
            })}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-xs text-muted">
              {!isSingle ? t('assessment.hintMulti') : question.required ? t('assessment.hintRequired') : t('assessment.hintSingle')}
            </p>
            {isLast ? (
              <Button onClick={finish} disabled={!canContinue} className="px-8 py-3 text-base">
                {skipping ? t('assessment.skipShow') : t('assessment.show')}
              </Button>
            ) : (
              <Button
                onClick={advance}
                disabled={!canContinue}
                variant={skipping ? 'secondary' : 'primary'}
              >
                {skipping ? t('assessment.skip') : t('assessment.continue')}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
