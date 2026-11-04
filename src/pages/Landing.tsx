import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink, Logo } from '../components/ui'
import { loadDraft } from '../lib/storage'
import { clamp, prefersReducedMotion } from '../lib/motion'
import '../styles/landing.css'

const STEPS = [
  {
    n: '01',
    title: 'Answer a few questions',
    text: 'Basics first, then only what applies to you — bank, investments, crypto.',
  },
  {
    n: '02',
    title: 'See your real risks',
    text: 'Ranked for someone in your position, not by headline fear.',
  },
  {
    n: '03',
    title: 'Work a short plan',
    text: 'A dozen actions at most, with time estimates. Tick them off toward 1000 points.',
  },
]

function tilt(e: PointerEvent<HTMLElement>) {
  if (prefersReducedMotion() || e.pointerType === 'touch') return
  const c = e.currentTarget
  const r = c.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  c.classList.add('hovering')
  c.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg')
  c.style.setProperty('--rx', ((0.5 - py) * 10).toFixed(2) + 'deg')
  c.style.setProperty('--mx', px * 100 + '%')
  c.style.setProperty('--my', py * 100 + '%')
}

function untilt(e: PointerEvent<HTMLElement>) {
  const c = e.currentTarget
  c.classList.remove('hovering')
  c.style.setProperty('--rx', '0deg')
  c.style.setProperty('--ry', '0deg')
}

export default function Landing() {
  const hasDraft = Object.keys(loadDraft()).length > 0
  const stepsRef = useRef<HTMLElement>(null)

  // Scroll lights the lantern (--lit) and tips each step card as it passes
  // the middle of the screen; the card nearest the centre glows.
  useEffect(() => {
    const root = document.documentElement
    let queued = false
    const update = () => {
      queued = false
      const max = Math.max(1, root.scrollHeight - innerHeight)
      root.style.setProperty('--lit', String(0.1 + 0.9 * clamp(scrollY / (max * 0.85))))
      const reduced = prefersReducedMotion()
      stepsRef.current?.querySelectorAll<HTMLElement>('.step-card').forEach((c) => {
        const r = c.getBoundingClientRect()
        const d = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1)
        c.style.setProperty('--sr', reduced ? '0deg' : (d * 9).toFixed(2) + 'deg')
        c.classList.toggle('lit', Math.abs(d) < 0.26)
      })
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
        <Link
          to="/assessment"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-muted transition-colors hover:text-ink"
        >
          Start →
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-20">
        {/* Hero */}
        <section className="pt-6 text-center sm:pt-10">
          <div className="hero-lantern" aria-hidden="true">
            <span className="halo" />
            <Logo live className="" />
          </div>
          <p className="mt-5 font-data text-[11px] font-semibold uppercase tracking-[0.18em] text-lantern-700">
            Free · Private · About 3 minutes
          </p>
          <h1 className="mx-auto mt-4 max-w-[20ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-[44px]">
            Know which risks are actually yours.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-muted">
            A short assessment that turns your situation into a ranked risk picture and a
            plan you can finish.
          </p>
          <div className="mt-8">
            <ButtonLink to="/assessment" className="px-8 py-3 text-[15px]">
              {hasDraft ? 'Resume the assessment' : 'Start the assessment'}
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs text-muted">
            No account · No tracking · Answers stay in your browser
          </p>
          <p className="mt-2 text-[13px]">
            <Link to="/sample" className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink">
              Just looking? See a sample plan →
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
            See how it works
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
          aria-label="How it works"
          className="l-steps mt-14 grid gap-3.5 sm:mt-16"
        >
          {STEPS.map((s, i) => (
            <div key={s.n} className="l-step" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="step-card" onPointerMove={tilt} onPointerLeave={untilt}>
                <span className="step-n">{s.n}</span>
                <div>
                  <h2 className="mt-1.5 text-[16px] font-bold tracking-tight">{s.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Why */}
        <section className="night-panel mt-14 px-7 py-9">
          <h2 className="text-[22px] font-extrabold tracking-tight">
            Threats first, products second.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#cfc6ba]">
            Security features answer specific threats. Professionals start by naming what
            matters, who would want it, and how likely an attack is — then pick controls
            that match. This tool walks you through the same logic.
          </p>
          <blockquote className="mt-6 border-l-2 border-lantern-400 pl-4 text-[15px] italic leading-relaxed text-[#efe9e1]">
            “If a control is painful and the attack it stops is rarer than the mistakes
            the control introduces, it is the wrong control.”
          </blockquote>
          <p className="mt-2 pl-4 text-xs text-[#a39d95]">
            The threat-modeling golden rule, after Shostack, OWASP &amp; EFF
          </p>
        </section>

        {/* Privacy */}
        <section className="mt-14 rounded-2xl bg-surface px-6 py-5 text-center ring-1 ring-stone-200/70">
          <p className="text-sm font-semibold">Private by design</p>
          <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-muted text-balance">
            No server, no account, no analytics. Your answers are saved only in this browser,
            until you erase them from your plan.
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-6">
        <p className="mx-auto max-w-2xl px-6 text-center text-xs leading-relaxed text-muted">
          Educational guidance only. Draws on public guidance from NCSC, CISA, EFF and NIST.
        </p>
      </footer>
      </div>
    </div>
  )
}
