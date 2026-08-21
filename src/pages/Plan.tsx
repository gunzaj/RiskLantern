import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { buildPlan } from '../lib/engine'
import * as store from '../lib/storage'
import type { Answers, Rec } from '../lib/types'
import { Button, Card, CategoryBadge, EffortDots, Logo, RiskBar, ThreatChip } from '../components/ui'

function RecommendationCard({
  rec,
  index,
  done,
  onToggle,
}: {
  rec: Rec
  index: number
  done: boolean
  onToggle: () => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <Card className={`transition-opacity ${done ? 'opacity-55' : ''}`}>
      <div className="flex items-start gap-4 p-5">
        <button
          onClick={onToggle}
          aria-label={done ? `Mark "${rec.title}" as not done` : `Mark "${rec.title}" as done`}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
            done ? 'border-sage-500 bg-sage-500 text-white' : 'border-stone-300 bg-white hover:border-lantern-400'
          }`}
        >
          {done && (
            <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" fill="none">
              <path d="M2 6l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-xs font-bold text-stone-300">{String(index + 1).padStart(2, '0')}</span>
            <h3 className={`font-semibold ${done ? 'line-through decoration-stone-300' : ''}`}>
              {rec.title}
            </h3>
            <CategoryBadge category={rec.category} />
            <EffortDots effort={rec.effort} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">{rec.why}</p>

          {rec.warning && (
            <p className="mt-3 rounded-xl bg-lantern-50 px-3 py-2 text-xs leading-relaxed text-lantern-700 ring-1 ring-inset ring-lantern-200">
              ⚠️ {rec.warning}
            </p>
          )}

          {open && (
            <ol className="mt-4 space-y-2 border-l-2 border-stone-100 pl-4">
              {rec.steps.map((step, i) => (
                <li key={i} className="text-sm leading-relaxed text-stone-600">
                  <span className="mr-2 font-bold text-lantern-500">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <ThreatChip id={rec.threats[0]} />
            <button
              onClick={() => setOpen(!open)}
              className="text-xs font-semibold text-lantern-600 hover:text-lantern-700"
              aria-expanded={open}
            >
              {open ? '− Hide steps' : '+ How to do it'}
            </button>
            {rec.link && (
              <a
                href={rec.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-stone-400 underline decoration-dotted hover:text-stone-600"
              >
                {rec.link.label} ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

export default function Plan() {
  const location = useLocation()
  const navigate = useNavigate()
  const [answers] = useState<Answers>(() => {
    const fromNav = (location.state as { answers?: Answers } | null)?.answers
    return fromNav ?? store.load().answers
  })
  const [done, setDone] = useState<Record<string, boolean>>(() => store.load().done)

  useEffect(() => {
    if (Object.keys(answers).length === 0) {
      navigate('/assessment', { replace: true })
      return
    }
    store.save({ answers, done })
  }, [answers, done, navigate])

  const plan = useMemo(() => buildPlan(answers), [answers])
  if (Object.keys(answers).length === 0) return null

  const completed = plan.actions.filter((r) => done[r.id]).length
  const topThreats = plan.threats.slice(0, 4)

  return (
    <div className="min-h-screen">
      <header className="no-print mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-bold tracking-tight">RiskLantern</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => window.print()}>
            🖨 Print / PDF
          </Button>
          <Button variant="secondary" onClick={() => navigate('/assessment', { state: { answers } })}>
            Edit answers
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        {/* Header */}
        <section className="pt-4 pb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-lantern-600">
            Your lantern report
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Here’s what actually matters for you
          </h1>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {plan.personas.map((p) => (
              <span
                key={p}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-stone-600 ring-1 ring-stone-200"
              >
                {p}
              </span>
            ))}
          </div>
        </section>

        {/* Tier */}
        <Card className="mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-lantern-50 to-paper p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-lantern-700">
              Your risk tier
            </p>
            <h2 className="mt-1 text-xl font-bold">{plan.tierName}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{plan.tierSummary}</p>
          </div>
        </Card>

        {/* Top threats */}
        <section className="mb-12">
          <h2 className="mb-1 text-xl font-bold tracking-tight">Your biggest risks, ranked</h2>
          <p className="mb-5 text-sm text-stone-400">
            Based on your answers — likelihood × impact for someone in your position.
          </p>
          <div className="space-y-3">
            {topThreats.map(({ threat, likelihood, impact }, i) => (
              <Card key={threat.id} className="p-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-lg font-black text-lantern-400">{i + 1}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold">{threat.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone-500">{threat.blurb}</p>
                    <div className="mt-3 space-y-1.5">
                      <RiskBar label="likelihood" value={likelihood} max={3} />
                      <RiskBar label="impact" value={impact} max={3} />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Action plan */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Your action plan</h2>
              <p className="text-sm text-stone-400">
                Ordered by protection-per-effort. Do them top to bottom.
              </p>
            </div>
            <span className="rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold text-sage-700 ring-1 ring-inset ring-sage-100">
              {completed} of {plan.actions.length} done
            </span>
          </div>
          <div className="space-y-4">
            {plan.actions.map((rec, i) => (
              <RecommendationCard
                key={rec.id}
                rec={rec}
                index={i}
                done={!!done[rec.id]}
                onToggle={() => setDone((d) => ({ ...d, [rec.id]: !d[rec.id] }))}
              />
            ))}
          </div>
        </section>

        {/* Skips */}
        <section className="mb-12">
          <h2 className="mb-1 text-xl font-bold tracking-tight">Safe to skip 🎉</h2>
          <p className="mb-5 text-sm text-stone-400">
            Security theater is a real budget drain. Based on your profile, you can ignore these
            without losing sleep.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {plan.skips.map((skip) => (
              <Card key={skip.id} className="p-5">
                <h3 className="font-semibold text-stone-700">
                  <span aria-hidden>⏭</span> {skip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">{skip.reason}</p>
                <p className="mt-3 text-xs italic leading-relaxed text-stone-400">{skip.revisit}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer actions */}
        <section className="no-print rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200/80">
          <h2 className="text-lg font-bold">That’s the whole list.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            A plan you finish beats a perfect one you abandon. Come back and re-run this when
            facts change: new holdings, going public, travel plans, or a new scare in the news.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={() => window.print()}>🖨 Save as PDF</Button>
            <Button variant="secondary" onClick={() => navigate('/assessment', { state: { answers } })}>
              Tweak my answers
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                store.clear()
                navigate('/')
              }}
            >
              Start over & erase everything
            </Button>
          </div>
          <p className="mt-6 text-xs text-stone-300">
            Your answers live only in this browser’s local storage. “Start over” deletes them.
          </p>
        </section>
      </main>
    </div>
  )
}
