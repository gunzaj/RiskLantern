import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import type { Answers } from '../lib/types'
import { normalizeSelection, visibleGroups, visibleQuestions } from '../lib/questions'
import { clearDraft, commitAnswers, load, loadDraft, saveDraft } from '../lib/storage'
import { usePageTitle } from '../lib/usePageTitle'
import { Brand, Button, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { Check } from '../components/Check'
import { LanguagePicker } from '../components/LanguagePicker'
import { LearnQuick } from '../components/LearnQuick'
import { useLearn, useT } from '../i18n'
import { localizeLearnTopic } from '../i18n/content'
import { BuildScreen, type BuildFacts } from '../components/BuildScreen'
import { TOP_RISKS, buildPlan } from '../lib/engine'
import { LEARN_TOPICS, topicById } from '../lib/learn'
import { prefersReducedMotion } from '../lib/motion'
import { onRovingKeys, rovingStart } from '../lib/useRoving'
import '../styles/assessment.css'

// Single-choice answers advance on their own; this beat lets the pick register.
const ADVANCE_MS = 380

// Plain-words explainers matched to questions where newcomers most often meet
// unfamiliar security terms. Opening one never leaves the assessment.
const QUESTION_TOPICS: Record<string, string[]> = {
  pm: ['password-manager', 'password-reuse'],
  email_mfa: ['two-factor', 'authenticator-app', 'passkeys'],
  sms_money: ['sim-swap'],
  updates: ['updates'],
  device_backup: ['device-backup'],
  money_mfa: ['two-factor', 'sim-swap'],
  money_alerts: ['money-alerts'],
  worries: ['phishing', 'threat-modeling'],
  crypto_where: ['self-custody', 'hardware-wallet', 'exchange-security'],
  backup: ['seed-phrase', 'metal-backup'],
  seed_handling: ['seed-phrase', 'backup-testing'],
  verify: ['address-verification'],
  passphrase: ['passphrase'],
  travel: ['travel-protocol'],
  public_profile: ['low-profile'],
}

interface NavState {
  /** Came from the plan to change answers. */
  edit?: boolean
  /** This history entry was added by moving on from the question before it,
   *  so the in-page Back can use the browser's own Back. */
  stepped?: boolean
}

// Category words like "authenticator app" mean nothing to many people, but they
// know the name of the app on their phone. The hint shows two or three names;
// this opens the longer list without crowding the card for everyone else.
function OptionExamples({ label, examples }: { label: string; examples: string[] }) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="px-4 pb-1">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id} className="link">
        <Icon name="chevronRight" className={`icon-sm opt-chevron${open ? ' is-open' : ''}`} />
        {open ? t('assessment.examples.hide') : t('assessment.examples.show')}
      </button>
      {open && (
        <ul id={id} aria-label={t('assessment.examples.label', { label })} className="mb-3 flex flex-wrap gap-1.5">
          {examples.map((name) => (
            <li key={name} className="chip">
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
  // Explainer names in the reader's language; the chips wait for them.
  const learnReady = useLearn()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const navState = (location.state as NavState | null) ?? {}
  // The question on screen lives in the URL (?q=id), so the browser's Back
  // goes to the previous question and a refresh stays put. Only the question
  // id is there: answers stay in storage, so nothing personal lingers in
  // browser history after an erase.
  const qParam = params.get('q')

  const [initial] = useState(() => {
    const draft = loadDraft()
    const saved = load().answers
    // Editing from the plan, or coming back to a step after the plan was
    // built (the draft is gone by then): start from the saved answers.
    const editing =
      Object.keys(saved).length > 0 && (!!navState.edit || (!!qParam && Object.keys(draft).length === 0))
    return { editing, answers: editing ? saved : draft }
  })
  const [answers, setAnswers] = useState<Answers>(initial.answers)
  const [building, setBuilding] = useState<BuildFacts | null>(null)
  const [quickTopic, setQuickTopic] = useState<string | null>(null)
  // Shown above the first question of a new section: what was just finished.
  const [sectionNote, setSectionNote] = useState<{ forId: string; group: string; minutes: number } | null>(null)
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  // Avoid writing a spurious draft when opening edit mode and leaving untouched.
  const dirty = useRef(false)

  useEffect(() => {
    if (!dirty.current) return
    saveDraft(answers)
  }, [answers])

  useEffect(() => () => clearTimeout(advanceTimer.current), [])

  usePageTitle(t('assessment.title'))
  const questions = useMemo(() => visibleQuestions(answers, locale), [answers, locale])
  const total = questions.length
  // Without a step in the URL (or with one that no longer exists, e.g. after
  // changing an answer that hides it), fall back to a sensible place: the
  // start when editing, the first open question otherwise.
  const urlStep = qParam ? questions.findIndex((q) => q.id === qParam) : -1
  const fallbackStep = useMemo(
    () => (initial.editing ? 0 : Math.min(firstUnansweredStep(answers), Math.max(0, total - 1))),
    // Only where to land on arrival: later answers must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [initial, total === 0],
  )
  const safeStep = urlStep !== -1 ? urlStep : fallbackStep
  const question = questions[safeStep]
  const questionId = question?.id
  const currentValues = question ? (answers[question.id] ?? []) : []
  // An answered question counts, so the bar moves on the pick and the last
  // question can reach 100%.
  const progress = total > 0 ? (safeStep + (currentValues.length > 0 ? 1 : 0)) / total : 0

  // Keep the URL in step with what is shown.
  useEffect(() => {
    if (building || !questionId || qParam === questionId) return
    navigate({ search: `?q=${questionId}` }, { replace: true, state: location.state })
  }, [building, questionId, qParam, navigate, location.state])

  const stepUrl = (id: string) => ({ search: `?q=${id}` })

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
      navigate(stepUrl(next.id), { state: { ...navState, stepped: true } satisfies NavState })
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
    dirty.current = true
    setAnswers(nextAnswers)
    // Single-choice answers are complete by definition, move on immediately.
    if (mode === 'single') {
      clearTimeout(advanceTimer.current)
      advanceTimer.current = setTimeout(
        () => goToQuestion(nextAnswers),
        prefersReducedMotion() ? 0 : ADVANCE_MS,
      )
    }
  }

  // The finished answers go straight into the plan store (keeping any progress
  // already made), so the plan page never depends on what the router carries.
  function startBuild(final: Answers) {
    clearDraft()
    commitAnswers(final, locale)
    // The build screen shows what the plan really holds.
    const stored = load()
    const plan = buildPlan(stored.basis, locale, { done: stored.done, current: stored.answers })
    setBuilding({
      risks: Math.min(TOP_RISKS, plan.threats.length),
      steps: plan.actions.length,
      // Exactly what the plan page lists under "What you can skip".
      skips: plan.skipAdvice.length + plan.skipped.length,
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
  const previous = safeStep > 0 ? questions[safeStep - 1] : null
  const tabStop = rovingStart(question.options.map((o) => currentValues.includes(o.value)))
  const helpTopics = (QUESTION_TOPICS[question.id] ?? [])
    .map((id) => topicById(id, LEARN_TOPICS))
    .filter((topic): topic is NonNullable<typeof topic> => !!topic)
    .map((topic) => localizeLearnTopic(topic, locale))

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-5 pt-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {/* A real link to the previous question. When that question is also
              the previous history entry, it uses the browser's Back instead,
              so the history does not grow in both directions. */}
          <Link
            to={previous ? stepUrl(previous.id) : '/'}
            state={previous ? location.state : undefined}
            onClick={(e) => {
              clearTimeout(advanceTimer.current)
              setSectionNote(null)
              if (previous && navState.stepped && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault()
                navigate(-1)
              }
            }}
            className="link"
          >
            <Icon name="arrowLeft" className="icon-sm" />
            {t('assessment.back')}
          </Link>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-3 sm:gap-4">
            <HelpLink />
            <LanguagePicker />
            <Brand compact />
          </div>
        </div>
        <ol className="mb-3 flex flex-wrap gap-1.5 text-caption" aria-label={t('assessment.sections')}>
          {groups.map((g, i) => (
            <li
              key={g.id}
              aria-current={i === groupIndex ? 'step' : undefined}
              className={`step-pill${i === groupIndex ? ' is-active' : i < groupIndex ? ' is-done' : ''}`}
            >
              {i < groupIndex && <Icon name="check" className="icon-sm text-good" />}
              {g.label}
            </li>
          ))}
        </ol>
        <div
          className="meter"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t('assessment.progress')}
        >
          <i style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
        </div>
        <p className="num mt-2 flex justify-between gap-3 text-caption text-muted">
          <span>
            {group?.label} {t('assessment.posOf', { n: groupPosition, total: group?.questions.length ?? 0 })}
          </span>
          <span>{t('assessment.questionOf', { n: Math.min(safeStep + 1, total), total })}</span>
        </p>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-16 sm:px-6">
        <div key={question.id} className="q-in pt-8">
          {sectionNote?.forId === question.id && (
            <p className="sec-note" role="status">
              <Icon name="checkCircle" className="icon-sm" />
              <span>{t('assessment.sectionDone', { group: sectionNote.group })}</span>
              <span className="font-normal">{t('assessment.minLeft', { n: sectionNote.minutes })}</span>
            </p>
          )}
          <h1 className="text-h1 font-extrabold">{question.title}</h1>
          {question.help && <p className="mt-2 text-muted">{question.help}</p>}
          {learnReady && helpTopics.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {helpTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setQuickTopic(topic.id)}
                  aria-label={t('task.explainTopic', { topic: topic.name })}
                  className="q-help-chip"
                >
                  <Icon name="info" className="icon-sm text-accent-text" />
                  <span>{topic.name}</span>
                </button>
              ))}
            </div>
          )}

          <div
            className={`mt-6 grid gap-3 ${question.type === 'multi' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}
            role={question.type === 'multi' ? 'group' : 'radiogroup'}
            aria-label={question.title}
            onKeyDown={onRovingKeys}
          >
            {question.options.map((opt, oi) => {
              const selected = currentValues.includes(opt.value)
              const role = question.type === 'multi' ? 'checkbox' : 'radio'
              return (
                // The card is a wrapper, not the button itself, so the examples
                // toggle can sit inside it without nesting one button in another.
                <div key={opt.value} className={`opt${selected ? ' is-on' : ''}`}>
                  <button
                    type="button"
                    onClick={() => select(opt.value, question.type)}
                    role={role}
                    aria-checked={selected}
                    data-roving
                    tabIndex={oi === tabStop ? 0 : -1}
                    className="opt-btn"
                  >
                    {opt.icon && <Icon name={opt.icon} className="icon-lg opt-icon" />}
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{opt.label}</span>
                      {opt.hint && <span className="block text-meta text-muted">{opt.hint}</span>}
                    </span>
                    {isSingle ? (
                      <span aria-hidden="true" className={`radio-dot${selected ? ' is-checked' : ''}`} />
                    ) : (
                      <Check checked={selected} />
                    )}
                  </button>
                  {opt.examples && opt.examples.length > 0 && (
                    <OptionExamples label={opt.label} examples={opt.examples} />
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className="text-meta text-muted">
              {!isSingle
                ? t('assessment.hintMulti')
                : question.required
                  ? t('assessment.hintRequired')
                  : t('assessment.hintSingle')}
            </p>
            {isLast ? (
              <Button onClick={finish} disabled={!canContinue} className="ml-auto">
                {skipping ? t('assessment.skipShow') : t('assessment.show')}
              </Button>
            ) : (
              <Button
                onClick={() => goToQuestion(answers)}
                disabled={!canContinue}
                variant={skipping ? 'secondary' : 'primary'}
                className="ml-auto"
              >
                {skipping ? t('assessment.skip') : t('assessment.continue')}
              </Button>
            )}
          </div>
        </div>
      </main>
      {quickTopic && <LearnQuick topicId={quickTopic} onClose={() => setQuickTopic(null)} />}
    </div>
  )
}
