import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { buildPlan, unmetRequires } from '../lib/engine'
import { milestoneLabel } from '../lib/milestones'
import {
  isActionDone,
  setActionDone,
  setSubtaskDone,
  subtaskKey,
  subtaskProgress,
} from '../lib/progress'
import * as store from '../lib/storage'
import type { Answers } from '../lib/types'
import { Badges, Button, Card, CategoryBadge, Logo, ThreatChip } from '../components/ui'
import { PromptBox } from '../components/PromptBox'

export default function ActionDetail() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const navState = location.state as { answers?: Answers; demo?: boolean } | null
  const isDemo = !!navState?.demo
  const backTarget = isDemo ? '/sample' : '/plan'
  const [answers] = useState<Answers>(() => {
    return navState?.answers ?? store.load().answers
  })
  const [done, setDone] = useState<Record<string, boolean>>(() =>
    isDemo ? {} : store.load().done,
  )

  useEffect(() => {
    if (!isDemo && Object.keys(answers).length === 0) navigate('/assessment', { replace: true })
  }, [answers, navigate, isDemo])

  const plan = useMemo(
    () => (Object.keys(answers).length === 0 ? null : buildPlan(answers)),
    [answers],
  )
  const action = plan?.actions.find((a) => a.id === id)

  useEffect(() => {
    if (plan && !action) navigate(backTarget, { replace: true })
  }, [plan, action, navigate, backTarget])

  if (!plan || !action) return null

  function persist(next: Record<string, boolean>) {
    setDone(next)
    if (!isDemo) store.save({ answers, done: next })
  }

  const complete = isActionDone(action, done)
  const { completed, total } = subtaskProgress(action, done)
  const pct = total > 0 ? Math.round((completed / total) * 100) : complete ? 100 : 0
  const blockers = plan && action ? unmetRequires(action, plan.actions, done) : []

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link to={backTarget} className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-display text-lg font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </Link>
        <Button variant="secondary" onClick={() => navigate(backTarget)}>
          ← Back to plan
        </Button>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24">
        <p className="font-data text-[10.5px] font-semibold uppercase tracking-[0.18em] text-smoke">
          {milestoneLabel(action.milestone)}
        </p>
        <h1 className="mt-2 text-[27px] font-extrabold leading-[1.08] tracking-tight sm:text-4xl sm:tracking-[-0.03em]">
          {action.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badges badges={action.badges} />
          <CategoryBadge category={action.category} />
          <span className="rounded-full bg-lantern-50 px-2.5 py-0.5 font-data text-xs font-semibold text-lantern-700 ring-1 ring-inset ring-lantern-200">
            +{action.points} pts
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-data text-xs font-medium text-smoke">
            {action.time}
          </span>
          {complete && (
            <span className="rounded-full bg-sage-100 px-2.5 py-0.5 font-data text-xs font-semibold text-sage-700">
              Done
            </span>
          )}
        </div>

        {blockers.length > 0 && !complete && (
          <div className="mt-6 rounded-2xl border border-lantern-200 bg-lantern-50/60 px-5 py-4">
            <p className="text-sm leading-relaxed text-stone-600">
              This builds on{' '}
              <button
                onClick={() =>
                  navigate(`/action/${blockers[0].id}`, {
                    state: { answers, ...(isDemo ? { demo: true } : {}) },
                  })
                }
                className="font-semibold text-lantern-700 hover:underline"
              >
                {blockers[0].title} →
              </button>
              <span className="text-stone-500"> Do that first, then come back here.</span>
            </p>
          </div>
        )}

        {/* Progress */}
        {total > 0 && (
          <Card className="mt-8 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-data text-xs font-bold uppercase tracking-[0.14em] text-smoke">
                Your progress
              </h2>
              <p className="font-data text-xs text-smoke">
                {completed} of {total} steps · {pct}%
                {complete ? ' · complete' : ''}
              </p>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-stone-100"
              role="progressbar"
              aria-valuenow={completed}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label={`${action.title} progress`}
            >
              <div
                className="h-full rounded-full bg-lantern-400 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-stone-400">
              Work through the steps below one at a time. When every box is checked, this task
              counts as done automatically.
            </p>
          </Card>
        )}

        {/* Why */}
        <section className="mt-8">
          <h2 className="text-lg font-bold tracking-tight">Why this matters</h2>
          <Card className="mt-3 p-5">
            <p className="leading-relaxed text-stone-600">{action.why}</p>
          </Card>
        </section>

        {/* Subtask checklist */}
        {total > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-bold tracking-tight">Step by step</h2>
            <p className="mb-3 mt-1 text-sm text-stone-400">
              One small thing at a time. Check each off as you finish it.
            </p>
            <ol className="space-y-2">
              {action.subtasks!.map((sub, i) => {
                const checked = !!done[subtaskKey(action.id, i)]
                return (
                  <li key={i} className="group relative">
                    {!checked && (
                      <span className="absolute bottom-3.5 left-0 top-3.5 w-[3px] rounded-r bg-lantern-400 opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                    {checked && (
                      <span className="absolute bottom-3.5 left-0 top-3.5 w-[3px] rounded-r bg-sage-500" />
                    )}
                    <button
                      onClick={() => persist(setSubtaskDone(action, done, i, !checked))}
                      role="checkbox"
                      aria-checked={checked}
                      className={`flex w-full items-start gap-3.5 overflow-hidden rounded-2xl border py-4 pl-5 pr-4 text-left transition-colors ${
                        checked
                          ? 'border-transparent bg-[#fafaf8]'
                          : 'border-ink/10 bg-white hover:border-ink/20'
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-[21px] w-[21px] shrink-0 place-items-center rounded-md border-[1.5px] transition-colors ${
                          checked ? 'border-sage-500 bg-sage-500' : 'border-ink/20 bg-white'
                        }`}
                      >
                        {checked && (
                          <svg viewBox="0 0 14 14" className="h-3 w-3 overflow-visible">
                            <path
                              className="check-path"
                              d="M2 7.4 5.6 11 12 3.4"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      <span className="flex-1 pt-0.5">
                        <span className="mr-2 font-data text-xs font-semibold text-stone-300">
                          {i + 1}
                        </span>
                        <span
                          className={`leading-relaxed ${
                            checked ? 'text-smoke line-through decoration-ink/20' : 'text-stone-700'
                          }`}
                        >
                          {sub}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </section>
        )}

        {/* Coarser overview */}
        <section className="mt-8">
          <h2 className="text-lg font-bold tracking-tight">The short version</h2>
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

        {/* AI prompt */}
        <section className="mt-8">
          <PromptBox rec={action} />
        </section>

        {/* Footer */}
        <section className="no-print mt-10 rounded-3xl bg-white p-8 text-center ring-1 ring-ink/10">
          <h2 className="text-lg font-bold">
            {complete ? 'Already done. Nice.' : total > 0 ? 'Work through the steps above.' : 'Ready to knock this out?'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            {complete
              ? 'Head back to the plan and pick the next item.'
              : total > 0
                ? `Budget about ${action.time}. Checking off all ${total} steps banks ${action.points} points automatically.`
                : `Budget about ${action.time}. Tick it off when you're finished to bank ${action.points} points.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {!complete && total === 0 && <Button onClick={() => persist(setActionDone(action, done, true))}>Mark as done</Button>}
            {complete && (
              <Button variant="secondary" onClick={() => persist(setActionDone(action, done, false))}>
                Reset to not done
              </Button>
            )}
            <Button variant={complete ? 'primary' : 'ghost'} onClick={() => navigate(backTarget)}>
              Back to plan
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
