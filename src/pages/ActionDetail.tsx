import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { buildPlan } from '../lib/engine'
import { milestoneLabel } from '../lib/milestones'
import * as store from '../lib/storage'
import type { Answers } from '../lib/types'
import { Button, Card, CategoryBadge, Logo, ThreatChip } from '../components/ui'

export default function ActionDetail() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [answers] = useState<Answers>(() => {
    const fromNav = (location.state as { answers?: Answers } | null)?.answers
    return fromNav ?? store.load().answers
  })
  const [done, setDone] = useState<Record<string, boolean>>(() => store.load().done)

  useEffect(() => {
    if (Object.keys(answers).length === 0) navigate('/assessment', { replace: true })
  }, [answers, navigate])

  const plan = useMemo(
    () => (Object.keys(answers).length === 0 ? null : buildPlan(answers)),
    [answers],
  )
  const action = plan?.actions.find((a) => a.id === id)

  useEffect(() => {
    if (plan && !action) navigate('/plan', { replace: true })
  }, [plan, action, navigate])

  if (!plan || !action) return null

  function toggleDone() {
    const next = { ...done, [action!.id]: !done[action!.id] }
    setDone(next)
    store.save({ answers, done: next })
  }

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link to="/plan" className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-bold tracking-tight">RiskLantern</span>
        </Link>
        <Button variant="secondary" onClick={() => navigate('/plan')}>
          ← Back to plan
        </Button>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-lantern-600">
          {milestoneLabel(action.milestone)}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{action.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <CategoryBadge category={action.category} />
          <span className="rounded-full bg-lantern-50 px-2.5 py-0.5 text-xs font-semibold text-lantern-700 ring-1 ring-inset ring-lantern-200">
            +{action.points} pts
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
            {action.time}
          </span>
          {done[action.id] && (
            <span className="rounded-full bg-sage-50 px-2.5 py-0.5 text-xs font-semibold text-sage-700 ring-1 ring-inset ring-sage-100">
              Done
            </span>
          )}
        </div>

        {/* Why */}
        <section className="mt-8">
          <h2 className="text-lg font-bold tracking-tight">Why this matters</h2>
          <Card className="mt-3 p-5">
            <p className="leading-relaxed text-stone-600">{action.why}</p>
          </Card>
        </section>

        {/* What to do */}
        <section className="mt-8">
          <h2 className="text-lg font-bold tracking-tight">What to do</h2>
          <Card className="mt-3 p-5">
            <ol className="space-y-3">
              {action.steps.map((step, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-stone-600">
                  <span className="font-bold text-lantern-500">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            {action.warning && (
              <p className="mt-4 rounded-xl bg-lantern-50 px-4 py-3 text-sm leading-relaxed text-lantern-700 ring-1 ring-inset ring-lantern-200">
                {action.warning}
              </p>
            )}
          </Card>
        </section>

        {/* Tools */}
        {action.tools && action.tools.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-bold tracking-tight">Tools you can use</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {action.tools.map((tool) => (
                <a
                  key={tool.url}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-stone-200 bg-white p-4 transition-colors hover:border-lantern-300 hover:bg-lantern-50/50"
                >
                  <p className="font-semibold text-stone-700 group-hover:text-lantern-700">
                    {tool.name} ↗
                  </p>
                  <p className="mt-0.5 truncate text-xs text-stone-400">{tool.url}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Threats covered */}
        <section className="mt-8">
          <h2 className="text-lg font-bold tracking-tight">What this defends against</h2>
          <div className="mt-3 space-y-2">
            {action.threats.map((tid) => (
              <ThreatChip key={tid} id={tid} />
            ))}
          </div>
        </section>

        {/* Next step */}
        <section className="mt-10 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200/80">
          <h2 className="text-lg font-bold">
            {done[action.id] ? 'Already done. Nice.' : 'Ready to knock this out?'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            {done[action.id]
              ? 'Head back to the plan and pick the next item.'
              : `Budget about ${action.time}. Tick it off when you're finished to bank ${action.points} points.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={toggleDone}>
              {done[action.id] ? 'Mark as not done' : 'Mark as done'}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/plan')}>
              Back to plan
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
