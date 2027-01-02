import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RestorePlan } from '../components/RestorePlan'
import { Brand, ButtonLink, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { Check } from '../components/Check'
import { LanternMark } from '../components/Lantern'
import { LanguagePicker } from '../components/LanguagePicker'
import { ScoreArc } from '../components/ScoreArc'
import { Odometer } from '../components/Odometer'
import { useT } from '../i18n'
import { DEMO_ANSWERS } from '../content/demo'
import { buildPlan } from '../lib/engine'
import { litShare, visualLit } from '../lib/lantern'
import { burstFrom } from '../lib/motion'
import { load, loadDraft } from '../lib/storage'
import '../styles/plan.css'
import '../styles/landing.css'

const STEPS = [
  { title: 'landing.step1.title', text: 'landing.step1.text' },
  { title: 'landing.step2.title', text: 'landing.step2.text' },
  { title: 'landing.step3.title', text: 'landing.step3.text' },
] as const

const BASICS = [
  { id: 'password-manager', icon: 'lock', title: 'landing.basics.pm.title', text: 'landing.basics.pm.text' },
  { id: 'two-factor', icon: 'key', title: 'landing.basics.mfa.title', text: 'landing.basics.mfa.text' },
  { id: 'phishing', icon: 'hook', title: 'landing.basics.phish.title', text: 'landing.basics.phish.text' },
] as const

// How many rows of the preview start checked so visitors immediately see progress.
const PREVIEW_DONE = 2

export default function Landing() {
  const { t, locale } = useT()
  const navigate = useNavigate()
  // The preview is the first list of the real sample plan, drawn with the
  // plan's own styles and live lantern, so visitors can feel how it works.
  const preview = useMemo(
    () =>
      buildPlan(DEMO_ANSWERS, locale)
        .actions.filter((a) => a.milestone === 'today')
        .slice(0, 4),
    [locale],
  )
  const [previewDone, setPreviewDone] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(preview.slice(0, PREVIEW_DONE).map((rec) => [rec.id, true])),
  )

  const doneCount = preview.filter((rec) => !!previewDone[rec.id]).length
  const totalPreviewPts = preview.reduce((sum, rec) => sum + rec.points, 0) || 1
  const earnedPreviewPts = preview.reduce((sum, rec) => sum + (previewDone[rec.id] ? rec.points : 0), 0)
  const scaledScore = Math.round((earnedPreviewPts / totalPreviewPts) * 1000)
    const lit = visualLit(litShare(scaledScore, 1000))

  function togglePreview(id: string, el: HTMLElement | null) {
    const turningOn = !previewDone[id]
    setPreviewDone((cur) => ({ ...cur, [id]: turningOn }))
    if (turningOn) burstFrom(el, 8, 52)
  }

  const hasDraft = Object.keys(loadDraft()).length > 0
  // A finished plan clears the draft, so check the plan store too: returning
  // visitors should land back on their plan, not on a blank assessment.
  const hasPlan = Object.keys(load().answers).length > 0

  return (
    <div className="min-h-screen">
      <header className="land-header mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <Brand />
        <nav className="flex items-center gap-5">
          <Link to="/learn" className="link">
            {t('learn.nav')}
          </Link>
          <HelpLink />
          <LanguagePicker />
          <span className="max-sm:hidden">
            <Link to={hasPlan ? '/plan' : '/assessment'} className="link link-accent">
              {hasPlan ? t('plan.pageTitle') : t('landing.start')}
            </Link>
          </span>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 sm:px-6">
        {/* First screen: what it is on one side, live interactive lantern preview on the other. */}
        <section className="land-hero">
          <div>
            <p className="land-pill">
              <span className="land-pill-dot" aria-hidden="true" />
              <span>{t('landing.promise')}</span>
            </p>
            <h1 className="mt-4 text-display font-extrabold">{t('landing.title')}</h1>
            <p className="mt-5 max-w-[46ch] text-muted">{t('landing.lead')}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ButtonLink to={hasPlan ? '/plan' : '/assessment'} className="px-7">
                {hasPlan ? t('landing.ctaPlan') : hasDraft ? t('landing.ctaResume') : t('landing.ctaStart')}
                <Icon name="arrowRight" className="icon-sm" />
              </ButtonLink>
              {hasPlan && (
                <Link to="/assessment" className="link">
                  {hasDraft ? t('landing.ctaResume') : t('landing.retake')}
                </Link>
              )}
              <Link to="/sample" className="link link-accent">
                {t('landing.sample')}
              </Link>
              <Link to="/whatif" className="link land-story-link" data-landing-story="true">
                {t('whatif.link')}
              </Link>
              <RestorePlan className="link" onRestored={() => navigate('/plan')} />
            </div>
            <p className="mt-5 flex max-w-[46ch] items-center gap-2 text-meta text-muted">
              <Icon name="book" className="icon-sm text-accent-text" />
              <span>
                <Link to="/learn" className="text-link">
                  {t('learn.nav')}
                </Link>{' '}
               · {t('learn.eyebrow')}
              </span>
            </p>
          </div>

          <figure
            className="land-preview"
            aria-label={t('landing.previewLabel')}
            style={{ ['--lit' as string]: lit }}
          >
            <div className="land-preview-head night-panel on-night">
              <div className="land-preview-lamp" aria-hidden="true">
                <ScoreArc score={scaledScore} maxPoints={1000} compact />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-body font-bold text-on-night">{t('milestone.today')}</p>
                  <p className="num text-caption text-on-night-muted">
                    <b className="font-display text-body font-extrabold text-on-night-accent"><Odometer value={scaledScore} /></b> / 1000
                  </p>
                </div>
                <div className="meter on-night-meter mt-2" aria-hidden="true">
                  <i style={{ transform: `scaleX(${Math.min(1, scaledScore / 1000)})` }} />
                </div>
                <p className="num mt-1.5 text-caption text-on-night-muted">
                  {t('plan.bucketCount', { done: doneCount, total: preview.length })}
                </p>
              </div>
            </div>

            <ul className="task-list land-preview-list">
              {preview.map((rec) => {
                const checked = !!previewDone[rec.id]
                return (
                  <li key={rec.id} className={`task-row land-row ${rec.badges[0] === 'do-first' ? 'cat-foundation' : rec.badges[0] === 'best-value' ? 'cat-value' : rec.badges[0] === 'biggest-shield' ? 'cat-shield' : rec.badges[0] === 'easiest' ? 'cat-easy' : 'cat-plain'}${checked ? ' is-done' : ''}`}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={t('card.doneLabel', { title: rec.title })}
                      onClick={(e) => togglePreview(rec.id, e.currentTarget)}
                      className="land-row-btn"
                    >
                      <Check checked={checked} />
                      <span className="task-main">
                        <span className="task-title">
                          <span>{rec.title}</span>
                        </span>
                      </span>
                      <span className="task-time">{rec.time}</span>
                      <span className="task-points num">
                        <span className="task-points-short" aria-hidden="true">
                          {rec.points}
                        </span>
                        <span className="task-points-full">{t('points.count', { points: rec.points })}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </figure>
        </section>

        {/* How it works: plain content, on the page without scripts or scrolling. */}
        <section aria-labelledby="how-title" className="mt-20">
          <h2 id="how-title" className="text-h2 font-extrabold">
            {t('landing.stepsLabel')}
          </h2>
          <ol className="land-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="land-step-card">
                <span className="land-n num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="text-h3 font-bold">{t(s.title)}</h3>
                <p className="mt-2 text-meta text-muted">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Beginner quick-start: 3 plain-English basics without needing a full assessment. */}
        <section aria-labelledby="basics-title" className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div>
              <h2 id="basics-title" className="text-h2 font-extrabold">
                {t('landing.basics.title')}
              </h2>
              <p className="mt-1.5 max-w-[58ch] text-meta text-muted">{t('landing.basics.lead')}</p>
            </div>
            <Link to="/learn" className="link link-accent">
              {t('learn.allExplainers')}
              <Icon name="arrowRight" className="icon-sm" />
            </Link>
          </div>
          <ul className="land-basics mt-5">
            {BASICS.map((b) => (
              <li key={b.id}>
                <Link to={`/learn/${b.id}`} className="land-basic-card">
                  <span className="land-basic-ico" aria-hidden="true">
                    <Icon name={b.icon} className="icon-sm" />
                  </span>
                  <h3 className="mt-3 text-body font-bold">{t(b.title)}</h3>
                  <p className="mt-1 text-meta text-muted">{t(b.text)}</p>
                  <span className="land-basic-more mt-3">
                    {t('learn.open')}
                    <Icon name="arrowRight" className="icon-sm" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Why */}
        <section
          className="land-why night-panel on-night mt-16 px-6 py-8 sm:px-10 sm:py-10"
          style={{ ['--lit' as string]: 0.85 }}
        >
          <div className="land-why-grid">
            <div className="max-w-[60ch]">
              <h2 className="text-h2 font-extrabold">{t('landing.why.title')}</h2>
              <p className="mt-3 text-on-night-muted">{t('landing.why.text')}</p>
              <figure className="mt-6 border-l-2 border-accent pl-4">
                <blockquote className="italic">{t('landing.why.quote')}</blockquote>
                <figcaption className="mt-2 text-meta text-on-night-muted">{t('landing.why.cite')}</figcaption>
              </figure>
            </div>
            <div className="land-why-lamp max-md:hidden" aria-hidden="true">
              <LanternMark />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-2 px-5 text-meta text-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p className="min-w-0">{t('landing.footer')}</p>
          <a
            href="https://github.com/gunzaj/RiskLantern"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 max-w-full shrink-0 items-center gap-2 rounded-control py-2 font-semibold text-accent-text underline decoration-current/40 underline-offset-4 hover:decoration-current"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.69.11 2.97.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.13 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
            </svg>
            <span>{t('landing.footer.github')}</span>
            <svg viewBox="0 0 24 24" className="icon icon-sm" aria-hidden="true" focusable="false">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
            {' '}<span className="sr-only">({t('landing.footer.newTab')})</span>
          </a>
        </div>
      </footer>
    </div>
  )
}
