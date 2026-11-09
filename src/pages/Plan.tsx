import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BADGE_META } from '../lib/badges'
import { buildPlan, TIER_BASIS, TIER_LEVELS, TIER_SUMMARIES, unmetRequires } from '../lib/engine'
import { MILESTONES } from '../lib/milestones'
import { exportReport } from '../lib/export'
import * as store from '../lib/storage'
import type { Answers, PlannedAction } from '../lib/types'
import { Button, Logo } from '../components/ui'
import { PromptBox } from '../components/PromptBox'
import { pickStarter } from '../lib/starter'
import { usePageTitle } from '../lib/usePageTitle'
import { burstFrom } from '../lib/motion'
import { ProgressRail } from '../components/ProgressRail'
import { RiskDial } from '../components/RiskDial'
import { HangingLantern, Lantern } from '../components/Lantern'
import { litShare, visualLit } from '../lib/lantern'
import { useLanternEffects } from '../lib/useLanternEffects'
import { TaskSheet } from '../components/TaskSheet'
import { Celebration } from '../components/Celebration'
import { HoldToErase } from '../components/HoldToErase'
import {
  coveredThreats,
  earnedPoints,
  isActionDone,
  scoreUnlockThreshold,
  setActionDone,
  setSubtaskDone,
  subtaskProgress,
} from '../lib/progress'

function RecommendationCard({
  rec,
  done,
  justDone,
  subProgress,
  blockedBy,
  onToggle,
  onOpen,
  onJump,
}: {
  rec: PlannedAction
  done: boolean
  /** True for the render right after the user finished this task, to play the check-in. */
  justDone: boolean
  subProgress: { completed: number; total: number }
  blockedBy: PlannedAction[]
  onToggle: () => void
  onOpen: () => void
  onJump: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const checkRef = useRef<HTMLSpanElement>(null)
  const primaryBadge = rec.badges[0]

  useEffect(() => {
    if (justDone) burstFrom(checkRef.current, 14, 70)
  }, [justDone])

  return (
    <div
      id={`action-${rec.id}`}
      className={`scroll-mt-24 rounded-2xl border bg-surface transition-colors ${
        done ? 'task-done border-transparent bg-stone-50' : 'border-stone-200/70'
      } ${justDone ? 'task-just-done' : ''}`}
    >
      <div className="flex items-start gap-1 py-4 pl-5 pr-5">
        {/* 44px tap target around a 22px circle */}
        <button
          onClick={onToggle}
          role="checkbox"
          aria-checked={done}
          aria-label={`Done: ${rec.title}`}
          className="group/check -my-2.5 -ml-2.5 grid h-11 w-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-lantern-500"
        >
          <span
            ref={checkRef}
            className={`relative grid h-[22px] w-[22px] place-items-center rounded-full border-[1.5px] transition-colors ${
              done ? 'border-sage-500 bg-sage-500' : 'border-control bg-surface group-hover/check:border-ink'
            }`}
          >
            {done && (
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
            <span
              aria-hidden="true"
              className="spark pointer-events-none absolute -top-1 left-full ml-1 whitespace-nowrap font-data text-xs font-semibold text-sage-600"
            >
              +{rec.points}
            </span>
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <button onClick={onOpen} className="block min-h-6 w-full text-left">
            <span
              className={`text-[15px] font-semibold leading-snug tracking-tight hover:underline decoration-stone-300 underline-offset-4 ${
                done ? 'text-muted line-through' : ''
              }`}
            >
              {rec.title}
            </span>
          </button>
          <p className={`mt-1 text-[13px] text-muted ${done ? 'opacity-60' : ''}`}>
            {rec.time} · +{rec.points} pts
            {primaryBadge && (
              <>
                {' · '}
                <span className="font-semibold text-lantern-700" title={BADGE_META[primaryBadge].hint}>
                  {BADGE_META[primaryBadge].label}
                </span>
              </>
            )}
            {subProgress.total > 0 && (
              <span> · {subProgress.completed}/{subProgress.total} steps</span>
            )}
          </p>

          {blockedBy.length > 0 && !done && (
            <button
              onClick={() => onJump(blockedBy[0].id)}
              className="mt-1.5 block text-left text-[13px] font-medium text-lantern-700 hover:underline"
            >
              Do “{blockedBy[0].title}” first →
            </button>
          )}

          {open && (
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{rec.why}</p>
          )}

          <div className="-mb-2 mt-0.5 flex items-center gap-4">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-muted hover:text-ink"
              aria-expanded={open}
            >
              {open ? 'Show less' : 'Why this matters'}
            </button>
            <PromptBox rec={rec} compact />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Plan({ demo }: { demo?: Answers }) {
  const location = useLocation()
  const navigate = useNavigate()
  const isDemo = !!demo
  const [answers] = useState<Answers>(() => {
    if (demo) return demo
    const fromNav = (location.state as { answers?: Answers } | null)?.answers
    return fromNav ?? store.load().answers
  })
  // The sample starts blank and is never saved, so it can't show (or touch)
  // the visitor's own progress.
  const [done, setDone] = useState<Record<string, boolean>>(() => (demo ? {} : store.load().done))

  const plan = useMemo(() => buildPlan(answers), [answers])
  usePageTitle(isDemo ? 'Sample plan' : 'Your plan')

  const earned = earnedPoints(plan.actions, done)
  const completed = plan.actions.filter((r) => isActionDone(r, done)).length

  const unlockThreshold = scoreUnlockThreshold(plan.actions)
  const scoreShown = completed >= unlockThreshold || earned >= 1000
  useLanternEffects(earned, 1000)

  const startWith = useMemo(() => pickStarter(plan.actions, done), [plan, done])

  const [justDone, setJustDone] = useState<string | null>(null)
  const [sheetId, setSheetId] = useState<string | null>(null)
  const [celebrating, setCelebrating] = useState(false)
  const sheetAction = plan.actions.find((a) => a.id === sheetId) ?? null

  // Every change to progress goes through here so the check-in animation and
  // the all-done celebration fire on the transition, never on page load.
  function applyDone(rec: PlannedAction, next: Record<string, boolean>) {
    const finished = !isActionDone(rec, done) && isActionDone(rec, next)
    setDone(next)
    if (!finished) return
    setJustDone(rec.id)
    setTimeout(() => setJustDone((id) => (id === rec.id ? null : id)), 1800)
    if (plan.actions.every((a) => isActionDone(a, next))) setTimeout(() => setCelebrating(true), 700)
  }

  const scrollToAction = (id: string) => {
    const el = document.getElementById(`action-${id}`)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('jump-flash')
    setTimeout(() => el.classList.remove('jump-flash'), 1800)
  }

  const heroRef = useRef<HTMLElement>(null)
  const [railVisible, setRailVisible] = useState(false)

  const coverage = useMemo(() => coveredThreats(plan, done, 3), [plan, done])

  useEffect(() => {
    if (isDemo) return
    if (Object.keys(answers).length === 0) {
      navigate('/assessment', { replace: true })
      return
    }
    store.save({ answers, done })
  }, [answers, done, navigate, isDemo])

  // Lantern glow follows points earned; reset it when leaving so other pages
  // (e.g. the landing hero) keep their default glow.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--lit', String(visualLit(litShare(earned, 1000))))
    return () => {
      root.style.removeProperty('--lit')
    }
  }, [earned])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setRailVisible(!entry.isIntersecting), {
      threshold: 0.12,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (Object.keys(answers).length === 0) return null

  return (
    <div className="min-h-screen">
      <HangingLantern
        earned={earned}
        max={1000}
        showPoints={scoreShown}
        threats={plan.threats.slice(0, 3).map(({ threat }) => ({
          id: threat.id,
          name: threat.name,
          covered: !!coverage[threat.id],
        }))}
      />
      <ProgressRail
        visible={railVisible || completed > 0}
        completed={completed}
        total={plan.actions.length}
        earned={earned}
        maxPoints={1000}
        threshold={unlockThreshold}
      />
      <header className="no-print mx-auto flex max-w-2xl items-center justify-between px-6 py-6 md:pt-14">
        <Link to="/" className="flex items-center gap-1.5">
          <Logo className="h-6 w-6" />
          <span className="font-display text-[17px] font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <button
            onClick={() =>
              isDemo
                ? navigate('/assessment')
                : navigate('/assessment', { state: { answers, edit: true } })
            }
            className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
          >
            {isDemo ? 'Start your own' : 'Edit answers'}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
            aria-label="Print or save as PDF"
          >
            PDF
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24 max-md:pb-36">
        {isDemo && (
          <div className="no-print mb-6 rounded-2xl border border-lantern-200 bg-lantern-50/60 px-5 py-4 text-center">
            <p className="text-sm font-semibold">This is a sample plan — explore freely, nothing is saved.</p>
            <div className="mt-1 flex flex-col items-center justify-center text-sm sm:flex-row sm:gap-4">
              <Link
                to="/"
                className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
              >
                ← Back to home
              </Link>
              <Link
                to="/assessment"
                className="inline-flex min-h-11 items-center font-medium text-lantern-700 hover:underline"
              >
                Start your own assessment →
              </Link>
            </div>
          </div>
        )}
        {/* Summary */}
        <section ref={heroRef} className="scroll-mt-24 pt-2">
          <RiskDial tier={plan.tier} levels={TIER_LEVELS} summaries={TIER_SUMMARIES()} />
          <h1 className="mt-8 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl">
            Your risks, ranked.
          </h1>
          <p className="mt-2 max-w-[52ch] text-[13px] text-muted">{TIER_BASIS}</p>
          {plan.personas.length > 0 && (
            <p className="mt-3 text-[13px] text-muted">
              {plan.personas.join(' · ')}
            </p>
          )}

          <ol className="mt-8 border-t border-stone-200/70">
            {plan.threats.slice(0, 3).map(({ threat }, i) => {
              const covered = coverage[threat.id]
              const defenders = plan.actions.filter((a) => a.threats.includes(threat.id))
              return (
                <li key={threat.id} className="border-b border-stone-200/70">
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-baseline gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
                      <span className="shrink-0 font-data text-xs text-muted">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[15px] font-semibold tracking-tight ${covered ? 'text-muted line-through' : ''}`}
                      >
                        {threat.name}
                      </span>
                      <span className="ml-auto flex shrink-0 items-baseline gap-3">
                        {covered && <span className="text-xs font-medium text-sage-600">Covered</span>}
                        <span
                          aria-hidden="true"
                          className="text-muted transition-transform group-open:rotate-180"
                        >
                          ↓
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-8">
                      <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{threat.blurb}</p>
                      {defenders.length > 0 ? (
                        <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-muted">Addressed by</span>
                          {defenders.map((a) => (
                            <button
                              key={a.id}
                              onClick={() => scrollToAction(a.id)}
                              className={`min-h-8 rounded-full px-3 py-1 text-left text-xs font-medium ring-1 ring-inset transition-colors ${
                                done[a.id]
                                  ? 'bg-sage-50 text-sage-700 ring-sage-100'
                                  : 'bg-surface text-ink ring-stone-200 hover:ring-ink/40'
                              }`}
                            >
                              {done[a.id] ? '✓ ' : ''}
                              {a.title}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-muted">
                          No task on your list targets this directly yet.
                        </p>
                      )}
                    </div>
                  </details>
                </li>
              )
            })}
          </ol>

          {plan.worries.length > 0 && (
            <details className="group mt-6 rounded-2xl bg-surface px-5 py-4 ring-1 ring-stone-200/70">
              <summary className="flex min-h-6 cursor-pointer list-none items-baseline text-sm font-semibold [&::-webkit-details-marker]:hidden">
                What about your worries?
                <span className="ml-2 font-normal text-muted">
                  {plan.worries.length} checked
                </span>
                <span aria-hidden="true" className="ml-auto text-muted transition-transform group-open:rotate-180">↓</span>
              </summary>
              <div className="mt-3 space-y-2.5 border-t border-stone-100 pt-3">
                {plan.worries.map((w) => (
                  <p key={w.worryId} className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-ink">{w.label}</span>
                    <span className="text-muted">
                      {' — '}
                      {w.verdict === 'high'
                        ? `#${w.rank} for you. Worth the worry.`
                        : w.verdict === 'mid'
                          ? `#${w.rank} for you. Real, but behind bigger things.`
                          : `#${w.rank} for you. Lower than most expect.`}
                    </span>
                  </p>
                ))}
              </div>
            </details>
          )}
        </section>

        {/* Plan */}
        <section className="pt-12">
          <div className="mb-8 min-[1140px]:hidden">
            <Lantern earned={earned} max={1000} showPoints={scoreShown} />
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="whitespace-nowrap text-xl font-extrabold tracking-tight">Your plan</h2>
            <p className="text-[13px] text-muted">
              {completed} of {plan.actions.length} tasks done · only finished tasks score
            </p>
          </div>

          {startWith && (
            <button
              onClick={() => scrollToAction(startWith.id)}
              className="no-print mt-4 w-full rounded-2xl bg-ink px-5 py-3.5 text-left text-paper transition-opacity hover:opacity-90"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/70">
                Start with this
              </span>
              <span className="mt-0.5 block text-[15px] font-semibold">
                {startWith.title} →
              </span>
            </button>
          )}

          {MILESTONES.map((m) => {
            const actions = plan.actions.filter((a) => a.milestone === m.id)
            if (actions.length === 0) return null
            const bucketDone = actions.filter((a) => !!done[a.id]).length
            return (
              <div key={m.id}>
                <div className="mb-3 mt-10 flex items-baseline justify-between gap-3">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
                    {m.label}
                  </h3>
                  <span className="text-xs text-muted">
                    {bucketDone} of {actions.length} tasks
                  </span>
                </div>
                <div className="space-y-2">
                  {actions.map((rec) => (
                    <RecommendationCard
                      key={rec.id}
                      rec={rec}
                      done={!!done[rec.id]}
                      justDone={justDone === rec.id}
                      subProgress={subtaskProgress(rec, done)}
                      blockedBy={unmetRequires(rec, plan.actions, done)}
                      onToggle={() => applyDone(rec, setActionDone(rec, done, !done[rec.id]))}
                      onOpen={() => setSheetId(rec.id)}
                      onJump={scrollToAction}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </section>

        {/* Footer */}
        <section className="no-print mt-14 border-t border-stone-200/70 pt-8 text-center">
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
            Finish beats perfect. Save your plan, and re-run when life changes.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button onClick={() => exportReport(plan, done)}>Save plan as file</Button>
            {isDemo ? (
              <Button variant="secondary" onClick={() => navigate('/assessment')}>
                Start your own assessment
              </Button>
            ) : (
              <Button
                variant="secondary"
                onClick={() => navigate('/assessment', { state: { answers, edit: true } })}
              >
                Tweak answers
              </Button>
            )}
          </div>
          {!isDemo && (
            <HoldToErase
              label="Start over & erase everything"
              onConfirm={() => {
                store.clear()
                navigate('/')
              }}
            />
          )}
        </section>
      </main>

      <TaskSheet
        action={sheetAction}
        actions={plan.actions}
        done={done}
        onClose={() => setSheetId(null)}
        onSetSubtask={(a, i, v) => applyDone(a, setSubtaskDone(a, done, i, v))}
        onSetDone={(a, v) => applyDone(a, setActionDone(a, done, v))}
        onOpenOther={(id) => {
          setSheetId(null)
          setTimeout(() => scrollToAction(id), 350)
        }}
      />
      <Celebration
        open={celebrating}
        score={earned}
        onClose={() => setCelebrating(false)}
        onSave={() => exportReport(plan, done)}
      />
    </div>
  )
}
