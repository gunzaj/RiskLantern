import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Brand, ButtonLink, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { Check } from '../components/TaskDetail'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { DEMO_ANSWERS } from '../content/demo'
import { buildPlan } from '../lib/engine'
import { load, loadDraft } from '../lib/storage'
import '../styles/plan.css'
import '../styles/landing.css'

const STEPS = [
  { title: 'landing.step1.title', text: 'landing.step1.text' },
  { title: 'landing.step2.title', text: 'landing.step2.text' },
  { title: 'landing.step3.title', text: 'landing.step3.text' },
] as const

// How many rows of the preview are shown as finished.
const PREVIEW_DONE = 2

export default function Landing() {
  const { t, locale } = useT()
  // The preview is the first list of the real sample plan, drawn with the
  // plan's own styles, so the page shows the product instead of describing it.
  const preview = useMemo(
    () =>
      buildPlan(DEMO_ANSWERS, locale)
        .actions.filter((a) => a.milestone === 'today')
        .slice(0, 4),
    [locale],
  )
  const hasDraft = Object.keys(loadDraft()).length > 0
  // A finished plan clears the draft, so check the plan store too: returning
  // visitors should land back on their plan, not on a blank assessment.
  const hasPlan = Object.keys(load().answers).length > 0

  return (
    <div className="min-h-screen">
      <header className="land-header mx-auto flex max-w-5xl items-center justify-between gap-2 px-5 py-4 sm:gap-3 sm:px-6">
        <Brand />
        <nav className="flex items-center gap-2 sm:gap-5">
          <Link to="/learn" className="link">
            {t('learn.nav')}
          </Link>
          <HelpLink />
          <LanguagePicker />
          <span className="max-sm:hidden">
            <Link to={hasPlan ? '/plan' : '/assessment'} className="link">
              {hasPlan ? t('plan.pageTitle') : t('landing.start')}
            </Link>
          </span>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20 sm:px-6">
        {/* First screen: what it is on one side, what you get on the other. */}
        <section className="land-hero">
          <div>
            <h1 className="text-display font-extrabold">{t('landing.title')}</h1>
            <p className="mt-5 max-w-[46ch] text-muted">{t('landing.lead')}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1">
              <ButtonLink to={hasPlan ? '/plan' : '/assessment'} className="px-7">
                {hasPlan ? t('landing.ctaPlan') : hasDraft ? t('landing.ctaResume') : t('landing.ctaStart')}
              </ButtonLink>
              {hasPlan && (
                <Link to="/assessment" className="link">
                  {hasDraft ? t('landing.ctaResume') : t('landing.retake')}
                </Link>
              )}
              <Link to="/sample" className="link link-accent">
                {t('landing.sample')}
              </Link>
            </div>
            <p className="mt-5 flex max-w-[46ch] gap-2 text-meta text-muted">
              <Icon name="shield" className="mt-0.5 text-good" />
              {t('landing.promise')}
            </p>
          </div>

          <figure className="land-preview" aria-label={t('landing.previewLabel')}>
            <div className="bucket-head">
              <p className="font-display text-h3 font-bold">{t('milestone.today')}</p>
              <p className="bucket-sub">{t('milestone.today.sub')}</p>
              <p className="bucket-count num">
                {t('plan.bucketCount', { done: Math.min(PREVIEW_DONE, preview.length), total: preview.length })}
              </p>
            </div>
            <ul className="task-list">
              {preview.map((rec, i) => (
                <li key={rec.id} className={`task-row land-row${i < PREVIEW_DONE ? ' is-done' : ''}`}>
                  <Check checked={i < PREVIEW_DONE} />
                  <span className="task-main">
                    <span className="task-title">
                      <span>{rec.title}</span>
                    </span>
                  </span>
                  <span className="task-time">{rec.time}</span>
                  <span className="task-points num">{rec.points}</span>
                </li>
              ))}
            </ul>
          </figure>
        </section>

        {/* How it works: plain content, on the page without scripts or scrolling. */}
        <section aria-labelledby="how-title" className="mt-16">
          <h2 id="how-title" className="text-h2 font-extrabold">
            {t('landing.stepsLabel')}
          </h2>
          <ol className="land-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="land-n num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="text-h3 font-bold">{t(s.title)}</h3>
                <p className="mt-1 text-meta text-muted">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Why */}
        <section className="night-panel on-night mt-16 px-6 py-8 sm:px-10 sm:py-10">
          <div className="max-w-[62ch]">
            <h2 className="text-h2 font-extrabold">{t('landing.why.title')}</h2>
            <p className="mt-3 text-on-night-muted">{t('landing.why.text')}</p>
            <figure className="mt-6 border-l-2 border-accent pl-4">
              <blockquote className="italic">{t('landing.why.quote')}</blockquote>
              <figcaption className="mt-2 text-meta text-on-night-muted">{t('landing.why.cite')}</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6">
        <p className="mx-auto max-w-5xl px-5 text-meta text-muted sm:px-6">{t('landing.footer')}</p>
      </footer>
    </div>
  )
}
