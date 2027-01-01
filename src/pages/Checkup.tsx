import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import type { Answers as AnswerMap, Question } from '../lib/types'
import { normalizeSelection, visibleQuestions } from '../lib/questions'
import {
  clearChange,
  clearCheckupDraft,
  commitAnswers,
  load,
  loadCheckupDraft,
  markChecked,
  saveCheckupDraft,
} from '../lib/storage'
import { toast } from '../lib/toast'
import { isEmptyChange, type PlanChange } from '../lib/update'
import { usePageTitle } from '../lib/usePageTitle'
import { AnswerQuestion } from '../components/AnswerQuestion'
import { Brand, Button, ButtonLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import '../styles/assessment.css'
import '../styles/answers.css'
import '../styles/story.css'

// The 90-day check-up: at most six questions, each "did anything change
// about this?". "No" moves on; "Yes" opens the answers behind it. A topic
// with nothing to ask (crypto, for someone who holds none) is left out.
const TOPICS = [
  { id: 'accounts', questions: ['pm', 'email_mfa'] },
  { id: 'devices', questions: ['updates', 'device_backup'] },
  { id: 'money', questions: ['money_accounts', 'invest_size', 'money_mfa', 'sms_money', 'money_alerts'] },
  {
    id: 'crypto',
    questions: ['crypto_holdings', 'crypto_where', 'backup', 'seed_handling', 'seed_where', 'verify', 'passphrase'],
  },
  { id: 'incidents', questions: ['past_incidents', 'incident_recent'] },
  { id: 'life', questions: ['family', 'travel', 'public_profile', 'at_risk'] },
] as const

type TopicId = (typeof TOPICS)[number]['id']

const picked = (q: Question, answers: AnswerMap): string[] => {
  const offered = new Set(q.options.map((o) => o.value))
  return (answers[q.id] ?? []).filter((v) => offered.has(v))
}
const mustAnswer = (q: Question) => q.type === 'multi' || !!q.required

export default function Checkup() {
  const { t, locale } = useT()
  usePageTitle(t('checkup.title'))
  const [saved] = useState(() => load().answers)
  // A check-up left midway is picked up where it stopped, edits included.
  const [draft] = useState(() => loadCheckupDraft())
  const [answers, setAnswers] = useState<AnswerMap>(draft?.answers ?? saved)
  const [step, setStep] = useState(draft?.step ?? 0)
  const [choice, setChoice] = useState<Partial<Record<TopicId, 'same' | 'changed'>>>(draft?.choice ?? {})
  const [result, setResult] = useState<PlanChange | null>(null)

  useEffect(() => {
    if (draft && (draft.step > 0 || Object.keys(draft.choice).length > 0)) toast(t('answers.restored'))
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const started = step > 0 || Object.keys(choice).length > 0 || answers !== (draft?.answers ?? saved)
  useEffect(() => {
    if (result) clearCheckupDraft()
    else if (started) saveCheckupDraft({ answers, step, choice })
  }, [answers, step, choice, result, started])

  const visible = useMemo(() => visibleQuestions(answers, locale), [answers, locale])
  const savedVisible = useMemo(() => new Set(visibleQuestions(saved, locale).map((q) => q.id)), [saved, locale])
  const topics = useMemo(
    () =>
      TOPICS.map((topic) => ({
        id: topic.id,
        questions: visible.filter((q) => (topic.questions as readonly string[]).includes(q.id)),
      })).filter((topic) => topic.questions.length > 0),
    [visible],
  )
  const topic = topics[Math.min(step, topics.length - 1)]

  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [step, result])

  if (Object.keys(saved).length === 0) return <Navigate to="/assessment" replace />

  if (result) {
    const lists: [string, PlanChange[keyof Pick<PlanChange, 'urgent' | 'added' | 'completed' | 'reopened' | 'removed'>]][] = [
      [t('checkup.result.urgent'), result.urgent],
      [t('checkup.result.added'), result.added],
      [t('checkup.result.completed'), result.completed],
      [t('checkup.result.reopened'), result.reopened],
      [t('checkup.result.removed'), result.removed],
    ]
    return (
      <Shell>
        <section className="checkup-card" data-checkup-result={isEmptyChange(result) ? 'nothing' : 'changed'}>
          <h2 ref={headingRef} tabIndex={-1} className="text-h2 font-extrabold">
            {t('checkup.result.title')}
          </h2>
          {isEmptyChange(result) ? (
            <p className="mt-2 flex items-center gap-2 font-semibold text-good">
              <Icon name="checkCircle" className="icon-sm" />
              {t('checkup.result.nothing')}
            </p>
          ) : (
            lists
              .filter(([, items]) => items.length > 0)
              .map(([label, items]) => (
                <div key={label} className="mt-3">
                  <h3 className="font-sans text-meta font-semibold tracking-normal">{label}</h3>
                  <ul className="checkup-list">
                    {items.map((item) => (
                      <li key={item.id}>{item.title}</li>
                    ))}
                  </ul>
                </div>
              ))
          )}
          {result.scoreBefore !== result.scoreAfter && (
            <p className="mt-3 text-meta">{t('plan.change.score', { before: result.scoreBefore, after: result.scoreAfter })}</p>
          )}
          <p className="mt-3 text-meta text-muted">{t('checkup.result.next')}</p>
          <ButtonLink to="/plan" className="mt-4">
            {t('answers.backToPlan')}
          </ButtonLink>
        </section>
      </Shell>
    )
  }

  // Questions that only exist because of an answer given in this check-up
  // ("I hold crypto now") have to be answered: the topic opens by itself.
  const fresh = topic.questions.some((q) => mustAnswer(q) && picked(q, answers).length === 0 && !savedVisible.has(q.id))
  const state = fresh ? 'changed' : choice[topic.id]
  const missing = state === 'changed' && topic.questions.some((q) => mustAnswer(q) && picked(q, answers).length === 0)
  const isLast = step >= topics.length - 1

  function toggle(q: Question, value: string) {
    const current = picked(q, answers)
    const has = current.includes(value)
    const next =
      q.type === 'multi'
        ? normalizeSelection(q, has ? current.filter((v) => v !== value) : [...current, value])
        : has && !q.required
          ? []
          : [value]
    setAnswers({ ...answers, [q.id]: next })
  }

  function goOn() {
    if (!isLast) {
      setStep(step + 1)
      return
    }
    const cleaned = { ...answers }
    for (const q of visible) cleaned[q.id] = picked(q, answers)
    const change = commitAnswers(cleaned, locale)
    // The check-up shows what changed itself, and the date is kept locally.
    clearChange()
    markChecked()
    setResult(change)
  }

  return (
    <Shell>
      <p className="num mt-6 text-caption text-muted" data-checkup-step="true">
        {t('checkup.stepOf', { n: step + 1, total: topics.length })}
      </p>
      <section className="checkup-card" data-checkup-topic={topic.id}>
        <h2 ref={headingRef} tabIndex={-1} className="text-h3 font-extrabold">
          {t(`checkup.topic.${topic.id}` as const)}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t(`checkup.topic.${topic.id}` as const)}>
          {(['same', 'changed'] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={state === v}
              disabled={fresh && v === 'same'}
              data-checkup-choice={v}
              onClick={() => setChoice({ ...choice, [topic.id]: v })}
              className={`story-choice${state === v ? ' is-active' : ''}`}
            >
              {state === v && <Icon name="check" className="icon-sm" />}
              {t(`checkup.${v}` as const)}
            </button>
          ))}
        </div>
        {state === 'changed' && (
          <div className="mt-4">
            <p className="text-meta font-semibold">{t('checkup.update')}</p>
            {topic.questions.map((q) => (
              <AnswerQuestion
                key={q.id}
                q={q}
                values={picked(q, answers)}
                missing={mustAnswer(q) && picked(q, answers).length === 0}
                onToggle={(value) => toggle(q, value)}
              />
            ))}
          </div>
        )}
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" className="link" onClick={() => setStep(step - 1)}>
            <Icon name="arrowLeft" className="icon-sm" />
            {t('assessment.back')}
          </button>
        ) : (
          <span />
        )}
        <div className="flex flex-wrap items-center gap-3">
          {missing && (
            <p className="text-meta font-semibold text-accent-text" role="status">
              {t('checkup.missing')}
            </p>
          )}
          <Button onClick={goOn} disabled={!state || missing} data-checkup-next="true">
            {isLast ? t('checkup.finish') : t('checkup.next')}
          </Button>
        </div>
      </div>
    </Shell>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  const { t } = useT()
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <Link to="/plan" className="link">
          <Icon name="arrowLeft" className="icon-sm" />
          {t('answers.backToPlan')}
        </Link>
        <div className="flex items-center gap-3">
          <LanguagePicker />
          <Brand compact />
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
        <h1 className="mt-4 text-h1 font-extrabold">{t('checkup.title')}</h1>
        <p className="mt-2 text-muted">{t('checkup.lead')}</p>
        {children}
      </main>
    </div>
  )
}
