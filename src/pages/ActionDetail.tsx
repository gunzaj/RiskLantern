import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BADGE_META } from '../lib/badges'
import { buildPlan, unmetRequires } from '../lib/engine'
import { linkify } from '../lib/linkify'
import { usePageTitle } from '../lib/usePageTitle'
import { milestoneLabel } from '../lib/milestones'
import {
  isActionDone,
  setActionDone,
  setSubtaskDone,
  subtaskKey,
  subtaskProgress,
} from '../lib/progress'
import * as store from '../lib/storage'
import type { Answers, Rec, ToolLink } from '../lib/types'
import { THREATS } from '../content/threats'
import { Button, Logo } from '../components/ui'
import { PromptBox } from '../components/PromptBox'

const CATEGORY_LABEL: Record<Rec['category'], string> = {
  accounts: 'Accounts',
  devices: 'Devices',
  money: 'Money',
  crypto: 'Self-custody',
  opsec: 'Low profile',
}

// Step text with any mentioned tool turned into a link, right where it's read.
function StepText({ text, tools }: { text: string; tools?: ToolLink[] }) {
  return (
    <>
      {linkify(text, tools).map((seg, i) =>
        seg.url ? (
          <a
            key={i}
            href={seg.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="font-medium text-lantern-700 underline decoration-lantern-300 underline-offset-2 hover:decoration-lantern-700"
          >
            {seg.text}
          </a>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  )
}

function Check({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${
        checked ? 'border-sage-500 bg-sage-500' : 'border-control bg-surface'
      }`}
    >
      {checked && (
        <svg viewBox="0 0 14 14" className="h-3 w-3 overflow-visible">
          <path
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
  )
}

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
  usePageTitle(action ? action.title : null)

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
  const blockers = unmetRequires(action, plan.actions, done)
  const badge = action.badges[0]
  const threatNames = action.threats
    .map((tid) => THREATS.find((t) => t.id === tid)?.name)
    .filter(Boolean)
    .join(' · ')
  const navStateFor = { answers, ...(isDemo ? { demo: true } : {}) }

  return (
    <div className="min-h-screen">
      <header className="no-print mx-auto flex max-w-2xl items-center justify-between px-6 py-6 md:pt-14">
        <Link to={backTarget} className="flex items-center gap-1.5">
          <Logo className="h-6 w-6" />
          <span className="font-display text-[17px] font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </Link>
        <Link
          to={backTarget}
          className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink"
        >
          ← Back to plan
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24">
        {isDemo && (
          <div className="no-print mb-6 rounded-2xl border border-lantern-200 bg-lantern-50/60 px-5 py-3 text-center text-sm">
            <span className="font-semibold">Sample task — ticks here aren’t saved.</span>{' '}
            <Link to="/assessment" className="font-medium text-lantern-700 hover:underline">
              Start your own assessment →
            </Link>
          </div>
        )}

        <p className="font-data text-[11px] font-semibold uppercase tracking-[0.18em] text-lantern-700">
          {milestoneLabel(action.milestone)}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl">
          {action.title}
        </h1>
        <p className="mt-3 text-[13px] text-muted">
          {action.time} · +{action.points} pts · {CATEGORY_LABEL[action.category]}
          {badge && (
            <>
              {' · '}
              <span className="font-semibold text-lantern-700" title={BADGE_META[badge].hint}>
                {BADGE_META[badge].label}
              </span>
            </>
          )}
          {complete && (
            <>
              {' · '}
              <span className="font-semibold text-sage-600">Done</span>
            </>
          )}
        </p>

        {blockers.length > 0 && !complete && (
          <p className="mt-6 rounded-2xl border border-lantern-200 bg-lantern-50/60 px-5 py-4 text-sm leading-relaxed text-stone-600">
            This builds on{' '}
            <button
              onClick={() => navigate(`/action/${blockers[0].id}`, { state: navStateFor })}
              className="font-semibold text-lantern-700 hover:underline"
            >
              {blockers[0].title} →
            </button>{' '}
            Do that first, then come back here.
          </p>
        )}

        {/* Why */}
        <section className="mt-8 border-t border-stone-200/70 pt-6">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            Why this matters
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-stone-600">{action.why}</p>
          {action.warning && (
            <p className="mt-4 rounded-xl bg-lantern-50 px-4 py-3 text-sm leading-relaxed text-lantern-700 ring-1 ring-inset ring-lantern-200">
              {action.warning}
            </p>
          )}
        </section>

        {/* Steps: a checklist when the task has subtasks, else the plain steps */}
        <section className="mt-8 border-t border-stone-200/70 pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
              {total > 0 ? 'Step by step' : 'How to do it'}
            </h2>
            {completed > 0 && (
              <p className="font-data text-xs text-muted" aria-live="polite">
                {completed} of {total} done{complete ? ' · task complete' : ''}
              </p>
            )}
          </div>
          {completed > 0 && (
            <div
              className="mt-3 h-1 overflow-hidden rounded-full bg-stone-200/70"
              role="progressbar"
              aria-valuenow={completed}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label={`${action.title} progress`}
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${complete ? 'bg-sage-500' : 'bg-lantern-400'}`}
                style={{ width: `${(completed / total) * 100}%` }}
              />
            </div>
          )}

          {total > 0 ? (
            <ol className="mt-3">
              {action.subtasks!.map((sub, i) => {
                const checked = !!done[subtaskKey(action.id, i)]
                const toggle = () => persist(setSubtaskDone(action, done, i, !checked))
                return (
                  <li key={i} className="border-b border-stone-200/70 last:border-b-0">
                    <div
                      role="checkbox"
                      aria-checked={checked}
                      tabIndex={0}
                      onClick={toggle}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault()
                          toggle()
                        }
                      }}
                      className="flex min-h-11 cursor-pointer items-start gap-3.5 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500"
                    >
                      <span className="pt-px">
                        <Check checked={checked} />
                      </span>
                      <span
                        className={`flex-1 text-[15px] leading-relaxed ${
                          checked ? 'text-muted line-through decoration-ink/20' : 'text-ink'
                        }`}
                      >
                        <StepText text={sub} tools={action.tools} />
                      </span>
                    </div>
                  </li>
                )
              })}
            </ol>
          ) : (
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed">
              {action.steps.map((step, i) => (
                <li key={i}>
                  <StepText text={step} tools={action.tools} />
                </li>
              ))}
            </ol>
          )}

          {total > 0 && (
            <details className="group mt-4">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium text-muted hover:text-ink [&::-webkit-details-marker]:hidden">
                The short version
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                  ↓
                </span>
              </summary>
              <ol className="mt-1 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-stone-600">
                {action.steps.map((step, i) => (
                  <li key={i}>
                    <StepText text={step} tools={action.tools} />
                  </li>
                ))}
              </ol>
            </details>
          )}
        </section>

        {/* Tools: also linked inline above; listed here for steps that say "see the tools below" */}
        {action.tools && action.tools.length > 0 && (
          <section className="mt-8 border-t border-stone-200/70 pt-6">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
              Tools
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {action.tools.map((tool) => (
                <li key={tool.url}>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[15px] font-medium text-lantern-700 hover:underline"
                  >
                    {tool.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-8 border-t border-stone-200/70 pt-6">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            Defends against
          </h2>
          <p className="mt-2 text-[15px] text-stone-600">{threatNames}</p>
        </section>

        <section className="no-print mt-8">
          <PromptBox rec={action} />
        </section>

        {/* Footer */}
        <section className="no-print mt-14 border-t border-stone-200/70 pt-8 text-center">
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
            {complete
              ? 'Done. Head back to the plan and pick the next one.'
              : total > 0
                ? `Budget ${action.time}. Ticking all ${total} steps banks ${action.points} points.`
                : `Budget ${action.time}. Mark it done to bank ${action.points} points.`}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {!complete && total === 0 && (
              <Button onClick={() => persist(setActionDone(action, done, true))}>Mark as done</Button>
            )}
            {complete && (
              <Button variant="secondary" onClick={() => persist(setActionDone(action, done, false))}>
                Reset to not done
              </Button>
            )}
            <Button
              variant={complete || total > 0 ? 'primary' : 'secondary'}
              onClick={() => navigate(backTarget)}
            >
              Back to plan
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
