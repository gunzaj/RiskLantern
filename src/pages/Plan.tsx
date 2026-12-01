import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { badgeMeta } from '../lib/badges'
import { buildPlan, tierBasis, tierLevels, tierSummaries, unmetRequires } from '../lib/engine'
import { MILESTONES } from '../lib/milestones'
import { exportReport } from '../lib/export'
import * as store from '../lib/storage'
import type { Answers, PlannedAction } from '../lib/types'
import { Button, Logo } from '../components/ui'
import { LanguagePicker } from '../components/LanguagePicker'
import { useT } from '../i18n'
import { pickStarter } from '../lib/starter'
import { usePageTitle } from '../lib/usePageTitle'
import { burstFrom, toast, useCountUp } from '../lib/motion'
import { ProgressRail } from '../components/ProgressRail'
import { RiskDial } from '../components/RiskDial'
import { HangingLantern, LanternMark } from '../components/Lantern'
import { LANTERN_STAGES, litShare, stageIndex, visualLit } from '../lib/lantern'
import { useLanternEffects } from '../lib/useLanternEffects'
import { TaskSheet } from '../components/TaskSheet'
import { Celebration } from '../components/Celebration'
import { HoldToErase } from '../components/HoldToErase'
import { CATEGORY_ICON, THREAT_ICON } from '../lib/icons'
import {
  coveredThreats,
  earnedPoints,
  isActionDone,
  scoreUnlockThreshold,
  setActionDone,
  setSubtaskDone,
  subtaskProgress,
} from '../lib/progress'
import '../styles/plan.css'

const MAX_POINTS = 1000
// How long a finished card stays in its section to play its exit before it
// moves to the "Done" pile. Matches the task-leave animation in plan.css.
const LEAVE_MS = 1300

const RING_C = 2 * Math.PI * 11

/** Progress ring on a task card: fills step by step, closes with a tick. */
function Ring({ fraction, done }: { fraction: number; done: boolean }) {
  return (
    <svg viewBox="0 0 30 30" className={`task-ring${done ? ' full' : ''}`} aria-hidden="true">
      <circle className="bg" cx="15" cy="15" r="11" />
      <circle
        className="fg"
        cx="15"
        cy="15"
        r="11"
        style={{ strokeDasharray: RING_C, strokeDashoffset: RING_C * (1 - (done ? 1 : fraction)) }}
      />
      <path className="tick" d="M9.5 15.4 13.4 19 20.5 11" />
    </svg>
  )
}

/** Three squares: how likely, how much harm. Rounded from the 0..3 score. */
function Meter({ label, value, tone }: { label: string; value: number; tone?: 'bad' }) {
  const filled = Math.max(1, Math.min(3, Math.round(value)))
  return (
    <span className={tone}>
      {label}
      <em>
        {[0, 1, 2].map((i) => (
          <i key={i} className={i < filled ? 'f' : undefined} />
        ))}
      </em>
    </span>
  )
}

function TaskCard({
  rec,
  done,
  leaving,
  subProgress,
  blockedBy,
  onToggle,
  onOpen,
  onJump,
}: {
  rec: PlannedAction
  done: boolean
  /** True while a just-finished card plays its exit before moving to "Done". */
  leaving: boolean
  subProgress: { completed: number; total: number }
  blockedBy: PlannedAction[]
  onToggle: () => void
  onOpen: () => void
  onJump: (id: string) => void
}) {
  const { t } = useT()
  const ringRef = useRef<HTMLButtonElement>(null)
  const badge = rec.badges[0] ? badgeMeta(rec.badges[0]) : null
  const fraction = subProgress.total > 0 ? subProgress.completed / subProgress.total : 0

  useEffect(() => {
    if (leaving) burstFrom(ringRef.current, 14, 70)
  }, [leaving])

  return (
    <div id={`action-${rec.id}`} className={`task-card scroll-mt-24${leaving ? ' task-leaving' : ''}`}>
      <div className="flex items-start gap-3 py-3.5 pl-3.5 pr-2">
        <span className="task-cat" aria-hidden="true">
          {CATEGORY_ICON[rec.category]}
        </span>
        <div className="min-w-0 flex-1">
          {/* The card is the summary. Everything else (why, tools, steps, the
              AI prompt) lives in the sheet this opens. */}
          <button onClick={onOpen} className="task-open block w-full text-left">
            <span className="block text-[15px] font-semibold leading-snug tracking-tight">{rec.title}</span>
            <span className="mt-1.5 flex flex-wrap gap-1.5">
              <span className="task-chip">⏱ {rec.time}</span>
              <span className="task-chip pts">{t('export.pts', { points: rec.points })}</span>
              {badge && (
                <span className="task-chip badge" title={badge.hint}>
                  {badge.label}
                </span>
              )}
              {subProgress.total > 0 && (
                <span className="task-chip">
                  {t('card.steps', { done: subProgress.completed, total: subProgress.total })}
                </span>
              )}
            </span>
            <span className="no-print mt-2 block text-[12.5px] font-semibold text-lantern-700">
              {t('card.open')}
            </span>
          </button>

          {blockedBy.length > 0 && !done && (
            <button
              onClick={() => onJump(blockedBy[0].id)}
              className="no-print mt-1 block min-h-8 text-left text-[13px] font-medium text-lantern-700 hover:underline"
            >
              {t('card.doFirst', { title: blockedBy[0].title })}
            </button>
          )}

          {/* Paper and PDF only: the steps live in the task sheet on screen. */}
          <div className="hidden print:block">
            <p className="mt-2 text-sm leading-relaxed">{rec.why}</p>
            {rec.need && (
              <p className="mt-2 text-sm leading-relaxed">
                <b>{t('task.need')}</b> {rec.need}
              </p>
            )}
            {rec.warning && (
              <p className="mt-2 text-sm leading-relaxed">
                <b>{t('task.warning')}</b> {rec.warning}
              </p>
            )}
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed">
              {(rec.subtasks?.length ? rec.subtasks : rec.steps).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* 44px tap target around the ring; it doubles as the done checkbox. */}
        <button
          ref={ringRef}
          onClick={onToggle}
          role="checkbox"
          aria-checked={done}
          aria-label={t('card.doneLabel', { title: rec.title })}
          className="task-ring-btn no-print"
        >
          <Ring fraction={fraction} done={done} />
          <span aria-hidden="true" className="task-pts font-data">
            +{rec.points}
          </span>
        </button>
      </div>
    </div>
  )
}

export default function Plan({ demo }: { demo?: Answers }) {
  const { t, tp, locale } = useT()
  const navigate = useNavigate()
  const isDemo = !!demo
  // Answers come from storage only, never from router state: history entries
  // outlive an erase, so anything carried there would come back with Back.
  const [answers] = useState<Answers>(() => demo ?? store.load().answers)
  // The sample starts blank and is never saved, so it can't show (or touch)
  // the visitor's own progress.
  const [done, setDone] = useState<Record<string, boolean>>(() => (demo ? {} : store.load().done))
  // Everyday-risk plans start short; this remembers "show me the rest".
  const [full, setFull] = useState<boolean>(() => (demo ? false : store.loadFull()))

  const plan = useMemo(() => buildPlan(answers, locale, { full }), [answers, locale, full])
  usePageTitle(isDemo ? t('plan.samplePageTitle') : t('plan.pageTitle'))

  const earned = earnedPoints(plan.actions, done)
  const completed = plan.actions.filter((r) => isActionDone(r, done)).length
  const total = plan.actions.length

  // The flame also follows steps ticked inside unfinished tasks, so every
  // step is felt. The score itself still counts finished tasks only.
  const glow = plan.actions.reduce((sum, a) => {
    if (isActionDone(a, done)) return sum + a.points
    const sub = subtaskProgress(a, done)
    return sum + (sub.total > 0 ? (a.points * sub.completed) / sub.total : 0)
  }, 0)
  const lit = visualLit(litShare(glow, MAX_POINTS))

  const unlockThreshold = scoreUnlockThreshold(plan.actions)
  const scoreShown = completed >= unlockThreshold || earned >= MAX_POINTS
  const shownScore = useCountUp(scoreShown ? earned : 0)
  useLanternEffects(earned, MAX_POINTS)

  const share = litShare(earned, MAX_POINTS)
  const stage = LANTERN_STAGES[stageIndex(share)]
  const levels = tierLevels(locale)

  const startWith = useMemo(() => pickStarter(plan.actions, done), [plan, done])

  const [leavingId, setLeavingId] = useState<string | null>(null)
  const [sheetId, setSheetId] = useState<string | null>(null)
  const [celebrating, setCelebrating] = useState(false)
  const sheetAction = plan.actions.find((a) => a.id === sheetId) ?? null

  // Every change to progress goes through here so the exit animation, the
  // small milestone moments and the all-done celebration fire on the
  // transition, never on page load.
  function applyDone(rec: PlannedAction, next: Record<string, boolean>) {
    const finished = !isActionDone(rec, done) && isActionDone(rec, next)
    setDone(next)
    if (!finished) return
    setLeavingId(rec.id)
    setTimeout(() => setLeavingId((id) => (id === rec.id ? null : id)), LEAVE_MS)
    if (plan.actions.every((a) => isActionDone(a, next))) {
      setTimeout(() => setCelebrating(true), 700)
      return
    }
    const bucket = plan.actions.filter((a) => a.milestone === rec.milestone)
    const stageBefore = stageIndex(litShare(earned, MAX_POINTS))
    const stageAfter = stageIndex(litShare(earnedPoints(plan.actions, next), MAX_POINTS))
    if (bucket.every((a) => isActionDone(a, next))) {
      toast(t('plan.bucketCleared', { name: t(`milestone.${rec.milestone}`) }))
    } else if (stageAfter > stageBefore) {
      toast(t('plan.stageToast', { name: t(`lantern.stage.${LANTERN_STAGES[stageAfter].id}.name`) }))
    }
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

  // The page-wide glow follows the flame; reset it when leaving so other
  // pages (e.g. the landing hero) keep their default glow.
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--lit', String(lit))
    return () => {
      root.style.removeProperty('--lit')
    }
  }, [lit])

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

  const finishedActions = plan.actions.filter((a) => isActionDone(a, done) && a.id !== leavingId)

  function toggleFull() {
    const next = !full
    setFull(next)
    if (!isDemo) store.saveFull(next)
  }

  return (
    <div className="min-h-screen">
      <HangingLantern
        earned={earned}
        glow={glow}
        max={MAX_POINTS}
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
        total={total}
        earned={earned}
        glow={glow}
        maxPoints={MAX_POINTS}
        threshold={unlockThreshold}
      />
      <header className="no-print mx-auto flex max-w-2xl items-center justify-between px-6 py-6 md:pt-14">
        <Link to="/" className="flex items-center gap-1.5">
          <Logo className="h-6 w-6" />
          <span className="font-display text-[17px] font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </Link>
        <div className="flex items-center gap-3 text-sm sm:gap-4">
          <button
            onClick={() =>
              isDemo ? navigate('/assessment') : navigate('/answers')
            }
            className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
          >
            {isDemo ? t('plan.startOwn') : t('plan.editAnswers')}
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink"
            aria-label={t('plan.pdfLabel')}
          >
            {t('plan.pdf')}
          </button>
          <LanguagePicker />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24 max-md:pb-36">
        {isDemo && (
          <div className="no-print mb-6 rounded-2xl border border-lantern-200 bg-lantern-50/60 px-5 py-4 text-center">
            <p className="text-sm font-semibold">{t('plan.sampleBanner')}</p>
            <div className="mt-1 flex flex-col items-center justify-center text-sm sm:flex-row sm:gap-4">
              <Link to="/" className="inline-flex min-h-11 items-center font-medium text-muted hover:text-ink">
                {t('plan.backHome')}
              </Link>
              <Link
                to="/assessment"
                className="inline-flex min-h-11 items-center font-medium text-lantern-700 hover:underline"
              >
                {t('plan.startOwnAssessmentLink')}
              </Link>
            </div>
          </div>
        )}

        {/* Summary: one compact panel for level, lantern and score. */}
        <section ref={heroRef} className="scroll-mt-24 pt-2">
          <div
            className={`plan-hero night-panel${share >= 1 ? ' full' : ''}`}
            style={{ ['--lit' as string]: lit }}
          >
            <div className="plan-hero-lamp no-print">
              <LanternMark />
            </div>
            <div className="min-w-0">
              <p className="plan-hero-level font-data">
                <i aria-hidden="true" />
                {t('plan.level', { level: levels[plan.tier] })}
              </p>
              <h2 key={stage.id} className="plan-hero-stage swap">
                {t(`lantern.stage.${stage.id}.name`)}
              </h2>
              <p className="plan-hero-sub" aria-live="polite">
                {t(`lantern.stage.${stage.id}.sub`)}
              </p>
              <p className="plan-hero-score font-data">
                {scoreShown ? (
                  <>
                    <b>{shownScore}</b> {t('lantern.pointsSuffix', { max: MAX_POINTS })}
                  </>
                ) : (
                  tp('rail.unlock', Math.max(unlockThreshold - completed, 0))
                )}
                <span> · {t('plan.tasksShort', { done: completed, total })}</span>
              </p>
              <div className="plan-hero-segs" aria-hidden="true">
                {plan.actions.map((a, i) => (
                  <i key={a.id} className={i < completed ? 'on' : undefined} />
                ))}
              </div>
            </div>
          </div>

          <details className="plan-fold group mt-3">
            <summary>
              {t('plan.levelWhy')}
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <div className="pb-4">
              <RiskDial tier={plan.tier} levels={levels} summaries={tierSummaries(locale)} />
              <p className="mt-3 max-w-[60ch] text-[13px] text-muted">{tierBasis(locale)}</p>
              {plan.personas.length > 0 && (
                <p className="mt-2 text-[13px] text-muted">{plan.personas.join(' · ')}</p>
              )}
            </div>
          </details>

          <h1 className="mt-8 text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl">
            {t('plan.heading')}
          </h1>

          <ol className="mt-5 border-t border-stone-200/70">
            {plan.threats.slice(0, 3).map(({ threat, likelihood, impact }) => {
              const covered = coverage[threat.id]
              const defenders = plan.actions.filter((a) => a.threats.includes(threat.id))
              const l = Math.max(1, Math.min(3, Math.round(likelihood)))
              const h = Math.max(1, Math.min(3, Math.round(impact)))
              return (
                <li key={threat.id} className="border-b border-stone-200/70">
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
                      <span className="shrink-0 text-xl" aria-hidden="true">
                        {THREAT_ICON[threat.id] ?? '•'}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[15px] font-semibold leading-snug tracking-tight ${covered ? 'text-muted line-through' : ''}`}
                        >
                          {threat.name}
                        </span>
                        {covered && (
                          <span className="text-xs font-medium text-sage-600">{t('plan.covered')}</span>
                        )}
                      </span>
                      <span
                        className="risk-meter font-data"
                        role="img"
                        aria-label={t('plan.meterLabel', { l, h })}
                      >
                        <Meter label={t('plan.likely')} value={likelihood} />
                        <Meter label={t('plan.harm')} value={impact} tone="bad" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-transform group-open:rotate-180"
                      >
                        ↓
                      </span>
                    </summary>
                    <div className="pb-4 pl-8">
                      <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{threat.blurb}</p>
                      {defenders.length > 0 ? (
                        <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-muted">{t('plan.addressedBy')}</span>
                          {defenders.map((a) => (
                            <button
                              key={a.id}
                              onClick={() => setSheetId(a.id)}
                              className={`min-h-8 rounded-full px-3 py-1 text-left text-xs font-medium ring-1 ring-inset transition-colors ${
                                isActionDone(a, done)
                                  ? 'bg-sage-50 text-sage-700 ring-sage-100'
                                  : 'bg-surface text-ink ring-stone-200 hover:ring-ink/40'
                              }`}
                            >
                              {isActionDone(a, done) ? '✓ ' : ''}
                              {a.title}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-muted">{t('plan.noTask')}</p>
                      )}
                    </div>
                  </details>
                </li>
              )
            })}
          </ol>

          {plan.worries.length > 0 && (
            <details className="plan-fold group mt-4">
              <summary>
                <span>
                  {t('plan.worries.title')}
                  <span className="ml-2 font-normal text-muted">
                    {tp('plan.worries.count', plan.worries.length)}
                  </span>
                </span>
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
              </summary>
              <div className="space-y-2.5 pb-4">
                {plan.worries.map((w) => (
                  <p key={w.worryId} className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-ink">{w.label}</span>
                    {' — '}
                    {t(`plan.worries.${w.verdict}`, { rank: w.rank })}
                  </p>
                ))}
              </div>
            </details>
          )}
        </section>

        {/* Plan */}
        <section className="pt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="whitespace-nowrap text-xl font-extrabold tracking-tight">{t('plan.yourPlan')}</h2>
            <p className="text-[13px] text-muted">{t('plan.tasksDone', { done: completed, total })}</p>
          </div>

          {startWith && (
            <button
              onClick={() => setSheetId(startWith.id)}
              className="no-print mt-4 w-full rounded-2xl bg-ink px-5 py-3.5 text-left text-paper transition-opacity hover:opacity-90"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-paper/70">
                {t('plan.startWith')}
              </span>
              <span className="mt-0.5 block text-[15px] font-semibold">{startWith.title} →</span>
            </button>
          )}

          {MILESTONES.map((m) => {
            const all = plan.actions.filter((a) => a.milestone === m.id)
            if (all.length === 0) return null
            const bucketDone = all.filter((a) => isActionDone(a, done)).length
            // Finished tasks move to the "Done" pile, after their exit has played.
            const open = all.filter((a) => !isActionDone(a, done) || a.id === leavingId)
            return (
              <div key={m.id}>
                <div className="mb-3 mt-9 flex items-baseline justify-between gap-3">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
                    {t(`milestone.${m.id}`)}
                  </h3>
                  <span
                    className={`text-xs ${bucketDone === all.length ? 'font-semibold text-sage-600' : 'text-muted'}`}
                  >
                    {bucketDone === all.length ? '✓ ' : ''}
                    {t('plan.bucketCount', { done: bucketDone, total: all.length })}
                  </span>
                </div>
                <div>
                  {open.map((rec) => (
                    <TaskCard
                      key={rec.id}
                      rec={rec}
                      done={isActionDone(rec, done)}
                      leaving={leavingId === rec.id}
                      subProgress={subtaskProgress(rec, done)}
                      blockedBy={unmetRequires(rec, plan.actions, done)}
                      onToggle={() => applyDone(rec, setActionDone(rec, done, !isActionDone(rec, done)))}
                      onOpen={() => setSheetId(rec.id)}
                      onJump={scrollToAction}
                    />
                  ))}
                </div>
              </div>
            )
          })}

          {finishedActions.length > 0 && (
            <details className="plan-fold done-pile group mt-8">
              <summary>
                {tp('plan.donePile', finishedActions.length)}
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
              </summary>
              <ul className="pb-2">
                {finishedActions.map((a) => (
                  <li key={a.id}>
                    <button onClick={() => setSheetId(a.id)} className="done-row">
                      <span className="line-through">{a.title}</span>
                      <span className="font-data">+{a.points}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {(plan.moreCount > 0 || (full && plan.tier === 0)) && (
            <div className="no-print mt-6 text-center">
              {!full && <p className="mx-auto max-w-sm text-[13px] text-muted">{t('plan.more.note')}</p>}
              <Button variant="secondary" onClick={toggleFull} className="mt-3">
                {full ? t('plan.more.hide') : tp('plan.more.show', plan.moreCount)}
              </Button>
            </div>
          )}
        </section>

        {/* What is not on the list, and why; plus first aid. */}
        <section className="mt-12 space-y-3">
          {plan.covered.length > 0 && (
            <details className="plan-fold good group">
              <summary>
                {t('plan.have.title')}
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
              </summary>
              <div className="pb-4 text-sm leading-relaxed text-muted">
                <p>{t('plan.have.intro')}</p>
                <ul className="mt-2 space-y-1">
                  {plan.covered.map((c) => (
                    <li key={c.id}>
                      <span className="text-sage-600">✓</span> {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}
          <details className="plan-fold group">
            <summary>
              {t('plan.skip.title')}
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <div className="pb-4 text-sm leading-relaxed text-muted">
              <p>{t('plan.skip.intro')}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>{t('plan.skip.antivirus')}</li>
                <li>{t('plan.skip.vpn')}</li>
                <li>{t('plan.skip.rotate')}</li>
              </ul>
              {plan.skipped.length > 0 && (
                <>
                  <p className="mt-3 font-semibold text-ink">{t('plan.skip.level')}</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {plan.skipped.map((s) => (
                      <li key={s.id}>{s.title}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </details>
          <details className="plan-fold warn group">
            <summary>
              {t('plan.help.title')}
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <ol className="list-decimal space-y-1.5 pb-4 pl-5 text-sm leading-relaxed text-muted">
              <li>{t('plan.help.1')}</li>
              <li>{t('plan.help.2')}</li>
              <li>{t('plan.help.3')}</li>
              <li>{t('plan.help.4')}</li>
            </ol>
          </details>
        </section>

        {/* Footer */}
        <section className="no-print mt-14 border-t border-stone-200/70 pt-8 text-center">
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">{t('plan.footer')}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button onClick={() => exportReport(plan, done, locale)}>{t('plan.save')}</Button>
            {isDemo ? (
              <Button variant="secondary" onClick={() => navigate('/assessment')}>
                {t('plan.startOwnAssessment')}
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => navigate('/answers')}>
                {t('plan.tweak')}
              </Button>
            )}
          </div>
          {!isDemo && (
            <HoldToErase
              className="mt-6"
              label={t('plan.erase')}
              onConfirm={() => {
                store.clear()
                navigate('/', { replace: true })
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
        onOpenOther={(id) => setSheetId(id)}
      />
      <Celebration
        open={celebrating}
        score={earned}
        onClose={() => setCelebrating(false)}
        onSave={() => exportReport(plan, done, locale)}
      />
    </div>
  )
}
