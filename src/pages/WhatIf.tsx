import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Brand, ButtonLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { buildPlan } from '../lib/engine'
import { load, loadStory, saveStory } from '../lib/storage'
import { DEMO_ANSWERS } from '../content/demo'
import { nextStoryStep, storyMoments, type Moment, type Outcome } from '../lib/story'
import { usePageTitle } from '../lib/usePageTitle'
import '../styles/story.css'

const OUTCOME_ICON: Record<Outcome, 'checkCircle' | 'half' | 'alert'> = {
  habit: 'checkCircle',
  task: 'half',
  open: 'alert',
}

/** "Your phone is stolen tonight": one calm, factual walk through what
 *  happens next, decided by the reader's own answers. Works without a plan.
 *  The one question it asks (screen lock) is kept in this browser only. */
export default function WhatIf() {
  const { t, locale } = useT()
  usePageTitle(t('whatif.title'))
  // Opened from the sample plan, the story is about the sample: it reads and
  // writes nothing of the visitor's own.
  const [params] = useSearchParams()
  const sample = params.get('sample') === '1'
  const planPath = sample ? '/sample' : '/plan'
  const [saved] = useState(() => (sample ? { answers: DEMO_ANSWERS, basis: DEMO_ANSWERS, done: {} } : load()))
  const hasPlan = Object.keys(saved.answers).length > 0
  const plan = useMemo(
    () => (hasPlan ? buildPlan(saved.basis, locale, { done: saved.done, current: saved.answers }) : null),
    [hasPlan, saved, locale],
  )
  const [story, setStory] = useState<Record<string, string>>(() => (sample ? {} : loadStory()))
  const moments = useMemo(() => storyMoments(plan, saved.done, story.screenLock), [plan, saved.done, story.screenLock])
  const [shown, setShown] = useState(1)
  const ended = shown > moments.length
  const nextStep = nextStoryStep(moments)
  const allStopped = moments.every((m) => m.outcome === 'habit')

  // Moving on puts the reader (and a screen reader) at the new moment.
  const focusOn = useRef<string | null>(null)
  useEffect(() => {
    if (!focusOn.current) return
    const el = document.getElementById(focusOn.current)
    focusOn.current = null
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ block: 'nearest' })
  })

  function answerLock(value: 'yes' | 'no') {
    const next = { ...story, screenLock: value }
    setStory(next)
    if (!sample) saveStory(next)
  }

  function advance() {
    const next = shown + 1
    focusOn.current = next > moments.length ? 'story-end' : `moment-${moments[next - 1].id}`
    setShown(next)
  }

  const text = (m: Moment): string => {
    if (m.notApplicable) return t('whatif.money.na')
    if (m.unlocked) return t('whatif.unlocked')
    if (m.id === 'lock' && m.outcome !== 'habit') {
      return story.screenLock === 'no' ? t('whatif.lock.task') : t('whatif.lock.open')
    }
    return t(`whatif.${m.id}.${m.outcome}` as const)
  }

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <Brand />
        <LanguagePicker />
      </header>
      <main className="mx-auto max-w-2xl px-5 pb-20 sm:px-6">
        <h1 className="mt-6 text-h1 font-extrabold">{t('whatif.title')}</h1>
        <p className="mt-2 text-muted">{t('whatif.lead')}</p>
        {!hasPlan && <p className="mt-2 text-meta text-muted">{t('whatif.noPlan')}</p>}

        <ol className="story" data-story="true">
          {moments.slice(0, shown).map((m, i) => (
            <li key={m.id} className="story-moment" data-moment={m.id} data-outcome={m.outcome}>
              <p className="num text-caption text-muted">{t('whatif.momentOf', { n: i + 1, total: moments.length })}</p>
              <h2 id={`moment-${m.id}`} tabIndex={-1} className="text-h3 font-extrabold">
                {t(`whatif.${m.id}.title` as const)}
              </h2>

              {m.id === 'lock' && (
                <div className="mt-3">
                  <p id="lock-question" className="text-meta font-semibold">
                    {t('whatif.lock.ask')}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="lock-question">
                    {(['yes', 'no'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={story.screenLock === v}
                        data-lock={v}
                        onClick={() => answerLock(v)}
                        className={`story-choice${story.screenLock === v ? ' is-active' : ''}`}
                      >
                        {story.screenLock === v && <Icon name="check" className="icon-sm" />}
                        {t(`whatif.lock.${v}` as const)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* The outcome is words and a mark, never colour alone. */}
              {!(m.id === 'lock' && !story.screenLock && m.outcome !== 'habit') && (
                <p className={`story-outcome is-${m.outcome}`} data-outcome-label="true">
                  <Icon name={OUTCOME_ICON[m.outcome]} className="icon-sm" />
                  {t(`whatif.outcome.${m.outcome}` as const)}
                </p>
              )}
              <p className="mt-2 text-meta">{text(m)}</p>
              {m.tasks.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {m.tasks.map((a) => (
                    <li key={a.id}>
                      <Link to={`${planPath}?task=${encodeURIComponent(a.id)}`} className="story-task" data-story-task={a.id}>
                        <span>{t('whatif.openTask', { title: a.title })}</span>
                        <Icon name="arrowRight" className="icon-sm" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        {!ended ? (
          <button type="button" className="btn btn-primary mt-5" data-story-next="true" onClick={advance}>
            {t('whatif.next')}
            <Icon name="arrowRight" className="icon-sm" />
          </button>
        ) : (
          <section className="story-end" aria-labelledby="story-end" data-story-end="true">
            <h2 id="story-end" tabIndex={-1} className="text-h3 font-extrabold">
              {t('whatif.end.title')}
            </h2>
            {nextStep ? (
              <>
                <p className="mt-1.5">{t('whatif.end.step', { title: nextStep.title })}</p>
                <ButtonLink to={`${planPath}?task=${encodeURIComponent(nextStep.id)}`} className="mt-3">
                  {t('plan.openSteps')}
                  <Icon name="arrowRight" className="icon-sm" />
                </ButtonLink>
              </>
            ) : !hasPlan ? (
              <>
                <p className="mt-1.5">{t('whatif.end.noPlan')}</p>
                <ButtonLink to="/assessment" className="mt-3">
                  {t('learn.takeCheck')}
                </ButtonLink>
              </>
            ) : allStopped ? (
              <p className="mt-1.5">{t('whatif.end.allGood')}</p>
            ) : (
              <>
                <p className="mt-1.5">{t('checkup.offer.text')}</p>
                <ButtonLink to={sample ? '/assessment' : '/checkup'} className="mt-3">
                  {sample ? t('plan.startOwnAssessment') : t('checkup.offer.start')}
                </ButtonLink>
              </>
            )}
            <p className="mt-4 border-t border-accent-line pt-3 text-meta">
              {t('whatif.end.real')}{' '}
              <Link to="/help?guide=lost-phone" className="text-link" data-story-guide="true">
                {t('whatif.end.guide')}
              </Link>
            </p>
            <p className="mt-2">
              <button
                type="button"
                className="link"
                onClick={() => {
                  focusOn.current = `moment-${moments[0].id}`
                  setShown(1)
                }}
              >
                {t('whatif.restart')}
              </button>
            </p>
          </section>
        )}

        <p className="mt-8">
          <Link to={hasPlan ? planPath : '/'} className="link">
            <Icon name="arrowLeft" className="icon-sm" />
            {sample ? t('landing.sample') : hasPlan ? t('answers.backToPlan') : t('plan.backHome')}
          </Link>
        </p>
      </main>
    </div>
  )
}
