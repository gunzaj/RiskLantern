import { Link } from 'react-router-dom'
import { ButtonLink, Logo } from '../components/ui'
import { loadDraft } from '../lib/storage'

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

export default function Landing() {
  const hasDraft = Object.keys(loadDraft()).length > 0
  return (
    <div className="min-h-screen">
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
        <section className="pt-10 text-center sm:pt-16">
          <p className="font-data text-[11px] font-semibold uppercase tracking-[0.18em] text-lantern-700">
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
        </section>

        {/* Steps */}
        <section className="mt-16 border-t border-stone-200/70 sm:mt-20">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="flex gap-5 border-b border-stone-200/70 py-6"
            >
              <span className="shrink-0 font-data text-xs font-semibold text-muted pt-1">
                {s.n}
              </span>
              <div>
                <h2 className="text-[16px] font-bold tracking-tight">{s.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Why */}
        <section className="mt-14">
          <h2 className="text-xl font-extrabold tracking-tight">
            Threats first, products second.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Security features answer specific threats. Professionals start by naming what
            matters, who would want it, and how likely an attack is — then pick controls
            that match. This tool walks you through the same logic.
          </p>
          <blockquote className="mt-6 border-l-2 border-lantern-400 pl-4 text-[15px] italic leading-relaxed text-stone-600">
            “If a control is painful and the attack it stops is rarer than the mistakes
            the control introduces, it is the wrong control.”
          </blockquote>
          <p className="mt-2 pl-4 text-xs text-muted">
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
  )
}
