import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink, Logo } from '../components/ui'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { RECS } from '../content/recommendations'
import { localizeRec } from '../i18n/content'
import { load, loadDraft } from '../lib/storage'
import { clamp, prefersReducedMotion } from '../lib/motion'
import '../styles/landing.css'

const STEPS = [
  { n: '01', title: 'landing.step1.title', text: 'landing.step1.text' },
  { n: '02', title: 'landing.step2.title', text: 'landing.step2.text' },
  { n: '03', title: 'landing.step3.title', text: 'landing.step3.text' },
] as const

// The three tasks ticked off in the preview: real ones from the plan, so
// the landing page shows the product instead of describing it.
const DEMO_IDS = ['breach-check', 'updates-on', 'money-alerts']

export default function Landing() {
  const { t, locale } = useT()
  const demo = DEMO_IDS.flatMap((id) => {
    const rec = RECS.find((r) => r.id === id)
    return rec ? [localizeRec(rec, locale)] : []
  })
  const hasDraft = Object.keys(loadDraft()).length > 0
  // A finished plan clears the draft, so check the plan store too: returning
  // visitors should land back on their plan, not on a blank assessment.
  const hasPlan = Object.keys(load().answers).length > 0
  const stepsRef = useRef<HTMLElement>(null)

  // Scroll lights the lantern (--lit); the steps fade in as they arrive.
  useEffect(() => {
    const root = document.documentElement
    let queued = false
    const update = () => {
      queued = false
      const max = Math.max(1, root.scrollHeight - innerHeight)
      root.style.setProperty('--lit', String(0.1 + 0.9 * clamp(scrollY / (max * 0.85))))
    }
    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    stepsRef.current?.querySelectorAll('.l-step').forEach((el) => io.observe(el))

    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      io.disconnect()
      root.style.removeProperty('--lit')
    }
  }, [])

  return (
    <div className="relative min-h-screen">
      <div className="room-glow no-print" aria-hidden="true" />
      <div className="relative z-[1]">
      <header className="mx-auto flex max-w-2xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6" />
          <span className="font-display text-[17px] font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <LanguagePicker />
          <Link
            to={hasPlan ? '/plan' : '/assessment'}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-muted transition-colors hover:text-ink"
          >
            {hasPlan ? t('plan.pageTitle') : t('landing.start')}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-20">
        {/* Hero */}
        <section className="pt-6 text-center sm:pt-10">
          <div className="hero-lantern" aria-hidden="true">
            <span className="halo" />
            <Logo live className="" />
          </div>
          <p className="mt-5 font-data text-[11px] font-semibold uppercase tracking-[0.18em] text-lantern-700">
            {t('landing.eyebrow')}
          </p>
          <h1 className="mx-auto mt-4 max-w-[20ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-[44px]">
            {t('landing.title')}
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-muted">
            {t('landing.lead')}
          </p>
          <div className="mt-8">
            <ButtonLink to={hasPlan ? '/plan' : '/assessment'} className="px-8 py-3 text-[15px]">
              {hasPlan ? t('landing.ctaPlan') : hasDraft ? t('landing.ctaResume') : t('landing.ctaStart')}
            </ButtonLink>
          </div>
          {hasPlan && (
            <p className="mt-2 text-[13px]">
              <Link
                to="/assessment"
                className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
              >
                {hasDraft ? t('landing.ctaResume') : t('landing.retake')}
              </Link>
            </p>
          )}
          <p className="mt-4 text-xs text-muted">
            {t('landing.trust')}
          </p>
          <p className="mt-2 text-[13px]">
            <Link to="/sample" className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink">
              {t('landing.sample')}
            </Link>
          </p>
          <button
            type="button"
            className="scroll-cue"
            onClick={() =>
              stepsRef.current?.scrollIntoView({
                behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                block: 'center',
              })
            }
          >
            {t('landing.how')}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
        </section>

        {/* Steps */}
        <section
          ref={stepsRef}
          aria-label={t('landing.stepsLabel')}
          className="l-steps mt-14 grid gap-3.5 sm:mt-16"
        >
          {/* A small looping preview of a plan being ticked off. Decorative:
              the same three steps are spelled out in the list below it. */}
          <div className="land-demo-wrap l-step" aria-hidden="true">
            <div className="land-demo">
              <div className="land-demo-top">
                <Logo className="land-demo-lamp h-9 w-9" live />
                <div>
                  <b>{t('plan.yourPlan')}</b>
                  <small>{t('landing.demo.sub')}</small>
                </div>
              </div>
              {demo.map((rec, i) => (
                <div key={rec.id} className={`land-demo-row r${i + 1}`}>
                  <span className="c" />
                  <span className="t">{rec.title}</span>
                  <span className="p">{rec.time}</span>
                </div>
              ))}
            </div>
          </div>
          <ol className="land-steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className="l-step" style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
                <span className="step-n">{s.n}</span>
                <div>
                  <h2 className="text-[16px] font-bold tracking-tight">{t(s.title)}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{t(s.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Why */}
        <section className="night-panel mt-14 px-7 py-9">
          <h2 className="text-[22px] font-extrabold tracking-tight">
            {t('landing.why.title')}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#cfc6ba]">
            {t('landing.why.text')}
          </p>
          <blockquote className="mt-6 border-l-2 border-lantern-400 pl-4 text-[15px] italic leading-relaxed text-[#efe9e1]">
            {t('landing.why.quote')}
          </blockquote>
          <p className="mt-2 pl-4 text-xs text-[#a39d95]">
            {t('landing.why.cite')}
          </p>
        </section>

        {/* Privacy */}
        <section className="mt-14 rounded-2xl bg-surface px-6 py-5 text-center ring-1 ring-stone-200/70">
          <p className="text-sm font-semibold">{t('landing.privacy.title')}</p>
          <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-muted text-balance">
            {t('landing.privacy.text')}
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-6">
        <p className="mx-auto max-w-2xl px-6 text-center text-xs leading-relaxed text-muted">
          {t('landing.footer')}
        </p>
      </footer>
      </div>
    </div>
  )
}
