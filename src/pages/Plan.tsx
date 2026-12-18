import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { badgeMeta } from '../lib/badges'
import { buildPlan, tierBasis, tierLevels, tierSummaries } from '../lib/engine'
import { MILESTONES } from '../lib/milestones'
import * as store from '../lib/storage'
import type { Answers, MilestoneId, PlannedAction } from '../lib/types'
import { Brand, Button, ButtonLink, Fold, HelpLink, TagHint } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { ThemeToggle } from '../components/ThemeToggle'
import { useT } from '../i18n'
import { pickStarter } from '../lib/starter'
import { usePageTitle } from '../lib/usePageTitle'
import { prefersReducedMotion, useCountUp } from '../lib/motion'
import { dismissToast, toast } from '../lib/toast'
import { useMediaQuery } from '../lib/useMediaQuery'
import { ProgressRail } from '../components/ProgressRail'
import { RiskDial } from '../components/RiskDial'
import { HangingLantern, LanternMark } from '../components/Lantern'
import { litShare, visualLit } from '../lib/lantern'
import { useLanternLit } from '../lib/useLanternEffects'
import { PANEL_QUERY, TaskSheet } from '../components/TaskSheet'
import { Check } from '../components/TaskDetail'
import { Celebration } from '../components/Celebration'
import { HoldToErase } from '../components/HoldToErase'
import { HelpSteps } from '../components/HelpSteps'
import { THREAT_ICON } from '../lib/icons'
import { formatDuration } from '../lib/duration'
import {
  coveredThreats,
  earnedPoints,
  isActionDone,
  setActionDone,
  setSubtaskDone,
  subtaskKey,
  subtaskProgress,
} from '../lib/progress'
import '../styles/plan.css'

const MAX_POINTS = 1000
// A finished row stays in its list while it plays its exit, then moves to
// "Done". Matches task-leave in plan.css: the tick draws (180ms), the row
// fades (200ms), the list closes up (200ms).
const LEAVE_MS = 580
const ERASE_UNDO_MS = 10_000

const step3 = (v: number) => Math.max(1, Math.min(3, Math.round(v))) as 1 | 2 | 3

const centreOf = (el: Element | null) => {
  if (!el || el === document.body) return null
  const r = el.getBoundingClientRect()
  return r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null
}

/** One task as a list row: tick box, title (opens the task), optional tag,
 *  time and points. Everything else lives in the task detail. */
function TaskRow({
  rec,
  done,
  subProgress,
  leaving,
  current,
  onToggle,
  onOpen,
}: {
  rec: PlannedAction
  done: boolean
  subProgress: { completed: number; total: number }
  /** True while a just-finished row plays its exit before moving to "Done". */
  leaving: boolean
  /** True while this task is open in the side panel. */
  current: boolean
  onToggle: (origin: HTMLElement) => void
  onOpen: () => void
}) {
  const { t, locale } = useT()
  const ref = useRef<HTMLLIElement>(null)
  const badge = rec.badges[0] ? badgeMeta(rec.badges[0], locale) : null

  // The exit closes the row from its real height, measured as it starts.
  useLayoutEffect(() => {
    if (leaving && ref.current) ref.current.style.setProperty('--h', `${ref.current.offsetHeight}px`)
  }, [leaving])

  return (
    <li
      ref={ref}
      id={`action-${rec.id}`}
      className={`task-row${leaving ? ' is-leaving' : ''}${current ? ' is-current' : ''}`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={t('card.doneLabel', { title: rec.title })}
        data-check={rec.id}
        onClick={(e) => onToggle(e.currentTarget)}
        className="task-check no-print"
      >
        <Check checked={done} />
      </button>
      <div className="task-main">
        <button type="button" data-title={rec.id} onClick={onOpen} className="task-title">
          <span>{rec.title}</span>
        </button>
        {!done && subProgress.completed > 0 && subProgress.total > 0 && (
          <span className="chip chip-good num no-print">
            {subProgress.completed}/{subProgress.total}
          </span>
        )}
        {badge && !done && <TagHint label={badge.label} hint={badge.hint} className="task-tag no-print" />}
      </div>
      <span className="task-time">{rec.time}</span>
      <span className="task-points num">
        <span aria-hidden="true">{rec.points}</span>
        <span className="visually-hidden">{t('points.count', { points: rec.points })}</span>
      </span>

      {/* Paper only: on screen the steps live in the task detail. */}
      <div className="task-print print-only">
        <p>{rec.why}</p>
        {rec.need && (
          <p>
            <b>{t('task.need')}</b> {rec.need}
          </p>
        )}
        {rec.warning && (
          <p>
            <b>{t('task.warning')}</b> {rec.warning}
          </p>
        )}
        <ol>
          {(rec.subtasks?.length ? rec.subtasks : rec.steps).map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </li>
  )
}

/** Header actions. Wide screens show them in a row; phones fold them into one
 *  Menu button so no label ever wraps, in any language. */
function HeaderActions({ isDemo }: { isDemo: boolean }) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      setOpen(false)
      ref.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = (
    <>
      <Link to="/learn" className="link">
        {t('learn.nav')}
      </Link>
      {isDemo ? (
        <Link to="/assessment" className="link">
          {t('plan.startOwn')}
        </Link>
      ) : (
        <Link to="/answers" className="link">
          {t('plan.editAnswers')}
        </Link>
      )}
      <button type="button" onClick={() => window.print()} className="link">
        {t('plan.print')}
      </button>
    </>
  )

  return (
    <>
      <div className="hidden items-center gap-3.5 sm:flex">
        {items}
        <LanguagePicker />
      </div>
      <div ref={ref} className="relative sm:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((v) => !v)}
          className="btn btn-secondary px-3.5"
        >
          <Icon name="menu" className="icon-sm" />
          {t('plan.menu')}
        </button>
        {open && (
          <div className="menu-pop" onClick={(e) => (e.target as HTMLElement).closest('a,button') && setOpen(false)}>
            {items}
            <LanguagePicker full />
          </div>
        )}
      </div>
    </>
  )
}

export default function Plan({ demo }: { demo?: Answers }) {
  const { t, tp, locale } = useT()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const isDemo = !!demo
  const wide = useMediaQuery(PANEL_QUERY)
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
  const totalMinutes = plan.actions.reduce((sum, a) => sum + a.minutes, 0)
  const remainingMinutes = plan.actions.reduce((sum, a) => sum + (isActionDone(a, done) ? 0 : a.minutes), 0)

  // The flame also follows steps ticked inside unfinished tasks, so every
  // step is felt. The score itself still counts finished tasks only.
  const glow = plan.actions.reduce((sum, a) => {
    if (isActionDone(a, done)) return sum + a.points
    const sub = subtaskProgress(a, done)
    return sum + (sub.total > 0 ? (a.points * sub.completed) / sub.total : 0)
  }, 0)
  // Where the next spark starts: set by whatever the user just ticked.
  const [shownGlow, sparkFrom] = useLanternLit(glow, MAX_POINTS)
  const lit = visualLit(litShare(shownGlow, MAX_POINTS))
  const shownScore = useCountUp(earned)

  const levels = tierLevels(locale)
  const startWith = useMemo(() => pickStarter(plan.actions, done), [plan, done])
  const coverage = useMemo(() => coveredThreats(plan, done, 3), [plan, done])

  // ── The open task lives in the URL (?task=id), so Back closes it and a
  //    link opens it. Ids only: never answers. ──
  const taskParam = params.get('task')
  const sheetAction = plan.actions.find((a) => a.id === taskParam) ?? null
  const sheetId = sheetAction?.id ?? null
  const lastSheetId = useRef<string | null>(sheetId)
  useEffect(() => {
    if (sheetId) lastSheetId.current = sheetId
  }, [sheetId])
  const pushed = (location.state as { task?: boolean } | null)?.task === true

  const openTask = useCallback(
    (id: string) => {
      if (id === sheetId) return
      // Switching from one task to another replaces the entry, so one Back
      // always closes the panel.
      navigate({ search: `?task=${encodeURIComponent(id)}` }, { replace: !!sheetId, state: { task: sheetId ? pushed : true } })
    },
    [navigate, sheetId, pushed],
  )
  const closeTask = useCallback(() => {
    if (!sheetId) return
    if (pushed) navigate(-1)
    else navigate({ search: '' }, { replace: true })
  }, [navigate, sheetId, pushed])

  // ── Finishing a task ──
  const [leaving, setLeaving] = useState<ReadonlySet<string>>(new Set())
  const [celebrating, setCelebrating] = useState(false)
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>())
  useEffect(() => {
    const all = timers.current
    return () => all.forEach(clearTimeout)
  }, [])
  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timers.current.delete(id)
      fn()
    }, ms)
    timers.current.add(id)
  }
  // An element to focus once React has rendered it (a restored row).
  const focusNext = useRef<string | null>(null)
  useEffect(() => {
    if (!focusNext.current) return
    const el = document.querySelector<HTMLElement>(focusNext.current)
    if (el) {
      focusNext.current = null
      el.focus()
    }
  })

  const buckets = useMemo(() => {
    const map: Record<MilestoneId, PlannedAction[]> = { today: [], week: [], later: [] }
    for (const a of plan.actions) map[a.milestone].push(a)
    return map
  }, [plan.actions])
  const bucketOf = (m: MilestoneId) => buckets[m]

  const handleExport = useCallback(() => {
    void import('../lib/export').then(({ exportReport }) => exportReport(plan, done, locale))
  }, [plan, done, locale])

  /** Put one task back exactly as it was before it was finished. */
  function undoFinish(rec: PlannedAction, before: Record<string, boolean>) {
    setDone((cur) => {
      const next = { ...cur }
      const keys = [rec.id, ...(rec.subtasks ?? []).map((_s, i) => subtaskKey(rec.id, i))]
      for (const k of keys) {
        if (before[k]) next[k] = true
        else delete next[k]
      }
      return next
    })
    setLeaving((s) => {
      const n = new Set(s)
      n.delete(rec.id)
      return n
    })
    setCelebrating(false)
    focusNext.current = `[data-check="${rec.id}"]`
    toast(t('plan.toast.undone', { title: rec.title }))
  }

  // Every change to progress goes through here, so the exit, the toast and
  // the all-done celebration fire on the action and never on page load.
  function applyDone(
    rec: PlannedAction,
    next: Record<string, boolean>,
    from: 'row' | 'detail',
    originEl?: Element | null,
  ) {
    const wasDone = isActionDone(rec, done)
    const nowDone = isActionDone(rec, next)
    const origin = originEl ?? document.activeElement
    sparkFrom(centreOf(origin))
    setDone(next)
    if (wasDone && !nowDone) {
      dismissToast()
      return
    }
    if (wasDone || !nowDone) return

    const quick = prefersReducedMotion()
    setLeaving((s) => new Set(s).add(rec.id))
    later(
      () =>
        setLeaving((s) => {
          const n = new Set(s)
          n.delete(rec.id)
          return n
        }),
      quick ? 0 : LEAVE_MS,
    )

    const before = done
    toast(t('plan.toast.done', { title: rec.title, points: rec.points }), {
      action: { label: t('action.undo'), onClick: () => undoFinish(rec, before) },
    })

    // Keyboard and screen-reader users keep their place: focus goes to the
    // next open task in the same list, or to the list's heading if none.
    if (from === 'row' && origin instanceof HTMLElement && origin.dataset.check === rec.id) {
      const open = bucketOf(rec.milestone).filter((a) => a.id !== rec.id && !isActionDone(a, next))
      const order = plan.actions.map((a) => a.id)
      const after = open.find((a) => order.indexOf(a.id) > order.indexOf(rec.id)) ?? open[0]
      const target = after
        ? document.querySelector<HTMLElement>(`[data-check="${after.id}"]`)
        : document.getElementById(`bucket-${rec.milestone}`)
      target?.focus({ preventScroll: true })
    }

    if (plan.actions.every((a) => isActionDone(a, next))) {
      later(() => setCelebrating(true), quick ? 0 : LEAVE_MS)
    }
  }

  const toggleRow = (rec: PlannedAction, origin?: HTMLElement) =>
    applyDone(rec, setActionDone(rec, done, !isActionDone(rec, done)), 'row', origin)

  function showDone() {
    const el = document.getElementById('plan-done') as HTMLDetailsElement | null
    if (!el) return
    el.open = true
    el.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    el.querySelector('summary')?.focus({ preventScroll: true })
  }

  // ── Saving ──
  useEffect(() => {
    if (isDemo) return
    if (Object.keys(answers).length === 0) {
      navigate('/assessment', { replace: true })
      return
    }
    store.save({ answers, done })
  }, [answers, done, navigate, isDemo])

  // ── The small pinned score shows once the score card is out of view ──
  const scoreRef = useRef<HTMLElement>(null)
  const [railVisible, setRailVisible] = useState(false)
  useEffect(() => {
    const el = scoreRef.current
    if (!el || typeof IntersectionObserver !== 'function') return
    const io = new IntersectionObserver(([entry]) => setRailVisible(!entry.isIntersecting), { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (Object.keys(answers).length === 0) return null

  function toggleFull() {
    const next = !full
    setFull(next)
    if (!isDemo) store.saveFull(next)
  }

  function erase() {
    // The copy needed for Undo is held in memory only, for ten seconds.
    const snap = store.snapshot()
    store.clear()
    navigate('/', { replace: true })
    toast(t('erase.toast'), {
      duration: ERASE_UNDO_MS,
      action: {
        label: t('action.undo'),
        onClick: () => {
          store.restore(snap)
          window.location.hash = '#/plan'
          toast(t('erase.restored'))
        },
      },
    })
  }

  const finished = plan.actions.filter((a) => isActionDone(a, done) && !leaving.has(a.id))
  const panelOpen = wide && !!sheetId

  return (
    <div
      className={`plan min-h-screen${panelOpen ? ' panel-open' : ''}`}
      style={{ ['--lit' as string]: lit }}
    >
      <HangingLantern
        earned={earned}
        max={MAX_POINTS}
        completed={completed}
        total={total}
        threats={plan.threats.slice(0, 3).map(({ threat }) => ({
          id: threat.id,
          name: threat.name,
          covered: !!coverage[threat.id],
        }))}
      />
      <ProgressRail
        visible={railVisible}
        completed={completed}
        total={total}
        earned={earned}
        maxPoints={MAX_POINTS}
      />
      <header className="no-print mx-auto flex max-w-2xl items-center justify-between gap-2 px-5 py-4 sm:px-6 md:pt-6">
        <Brand />
        <div className="flex items-center gap-2 sm:gap-3.5">
          <HelpLink compact />
          <HeaderActions isDemo={isDemo} />
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 pb-10 sm:px-6 max-md:pb-36">
        {isDemo && (
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-x-5 rounded-card border border-accent-line bg-accent-bg px-4 pt-2.5 pb-0.5">
            <p className="text-meta font-semibold">{t('plan.sampleBanner')}</p>
            <div className="flex flex-wrap gap-x-5">
              <Link to="/assessment" className="link link-accent">
                {t('plan.startOwnAssessment')}
              </Link>
              <Link to="/" className="link">
                {t('plan.backHome')}
              </Link>
            </div>
          </div>
        )}

        <h1 className="text-h1 font-extrabold">{t('plan.h1')}</h1>
        <p className="mt-2 text-muted">
          {t('plan.summary', { level: levels[plan.tier] })}{' '}
          {tp('plan.summaryTasks', total, { time: formatDuration(totalMinutes, locale) })}
        </p>

        {/* One score story: the number, its bar, tasks done, and what it means. */}
        <section ref={scoreRef} aria-labelledby="score-label" className="score night-panel on-night mt-6">
          <div className="score-lamp no-print">
            <LanternMark />
          </div>
          <div className="min-w-0">
            <h2 id="score-label" className="font-sans text-meta font-semibold tracking-normal text-on-night-muted">
              {t('plan.score.label')}
            </h2>
            <p className="mt-1 text-on-night-muted">
              <b className="num font-display text-score font-extrabold text-on-night-accent">{shownScore}</b>{' '}
              {t('plan.score.of', { max: MAX_POINTS })}
            </p>
            <div
              className="meter on-night-meter mt-3"
              role="meter"
              aria-labelledby="score-label"
              aria-valuemin={0}
              aria-valuemax={MAX_POINTS}
              aria-valuenow={earned}
              aria-valuetext={t('plan.score.valueText', { points: earned, max: MAX_POINTS })}
            >
              <i style={{ transform: `scaleX(${Math.min(1, earned / MAX_POINTS)})` }} />
            </div>
            <p className="mt-3 text-meta text-on-night-muted">
              <span className="num font-semibold text-on-night">
                {t('plan.score.tasks', { done: completed, total })}
                {completed > 0 && remainingMinutes > 0 && (
                  <> · {t('plan.timeLeft', { time: formatDuration(remainingMinutes, locale) })}</>
                )}
                .
              </span>{' '}
              {t('plan.score.note')}
            </p>
          </div>
        </section>

        <div className="mt-4">
          <Fold summary={t('plan.levelWhy')}>
            <RiskDial tier={plan.tier} levels={levels} summaries={tierSummaries(locale)} />
            <p className="mt-3 max-w-[60ch] text-meta text-muted">{tierBasis(locale)}</p>
            {plan.personas.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {plan.personas.map((p) => (
                  <li key={p} className="chip">
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </Fold>
        </div>

        {/* Risks */}
        <section className="pt-8">
          <h2 className="text-h2 font-extrabold">{t('plan.heading')}</h2>
          <ol className="mt-4">
            {plan.threats.slice(0, 3).map(({ threat, likelihood, impact }) => {
              const covered = coverage[threat.id]
              const defenders = plan.actions.filter((a) => a.threats.includes(threat.id))
              return (
                <li key={threat.id}>
                  <details className="fold fold-top risk">
                    <summary>
                      <Icon name={THREAT_ICON[threat.id] ?? 'alert'} className="text-muted" />
                      <span className="risk-name">{threat.name}</span>
                      <span className="risk-chips">
                        {covered && <span className="chip chip-good">{t('plan.covered')}</span>}
                        <span className="chip chip-likely">{t(`risk.likely.${step3(likelihood)}`)}</span>
                        <span className="chip chip-harm">{t(`risk.harm.${step3(impact)}`)}</span>
                      </span>
                      <Icon name="chevronRight" className="fold-chevron" />
                    </summary>
                    <div className="fold-body">
                      <p className="max-w-[60ch] text-meta text-muted">{threat.blurb}</p>
                      {defenders.length > 0 ? (
                        <div className="no-print mt-3">
                          <p className="text-caption font-semibold text-muted">{t('plan.addressedBy')}</p>
                          <ul className="mt-1">
                            {defenders.map((a) => (
                              <li key={a.id}>
                                <button type="button" onClick={() => openTask(a.id)} className="link gap-2 text-ink">
                                  <Icon
                                    name={isActionDone(a, done) ? 'checkCircle' : 'chevronRight'}
                                    className={`icon-sm ${isActionDone(a, done) ? 'text-good' : 'text-muted'}`}
                                  />
                                  <span className="whitespace-normal text-left">{a.title}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="mt-3 text-meta text-muted">{t('plan.noTask')}</p>
                      )}
                    </div>
                  </details>
                </li>
              )
            })}
          </ol>

          {plan.worries.length > 0 && (
            <Fold summary={tp('plan.worries.title', plan.worries.length)}>
              <dl className="space-y-2.5">
                {plan.worries.map((w) => (
                  <div key={w.worryId} className="text-meta">
                    <dt className="font-semibold">{w.label}</dt>
                    <dd className="text-muted">{t(`plan.worries.${w.verdict}`, { rank: w.rank })}</dd>
                  </div>
                ))}
              </dl>
            </Fold>
          )}
        </section>

        {/* Tasks */}
        <section className="pt-8">
          <h2 className="text-h2 font-extrabold">{t('plan.tasks')}</h2>

          {startWith && (
            <button type="button" onClick={() => openTask(startWith.id)} className="start-card on-night no-print">
              <span className="min-w-0 flex-1 font-semibold">{t('plan.startHere', { title: startWith.title })}</span>
              <span className="start-pill">
                {t('plan.openSteps')}
                <Icon name="arrowRight" className="icon-sm" />
              </span>
            </button>
          )}

          {MILESTONES.map((m) => {
            const all = bucketOf(m.id)
            if (all.length === 0) return null
            const bucketDone = all.filter((a) => isActionDone(a, done)).length
            const bucketLeftMinutes = all.reduce((sum, a) => sum + (isActionDone(a, done) ? 0 : a.minutes), 0)
            // Finished tasks move to "Done", after their exit has played.
            const open = all.filter((a) => !isActionDone(a, done) || leaving.has(a.id))
            return (
              <div key={m.id} className="bucket">
                <div className="bucket-head">
                  <h3 id={`bucket-${m.id}`} tabIndex={-1} className="text-h3 font-bold">
                    {t(`milestone.${m.id}`)}
                  </h3>
                  <p className="bucket-sub">{t(`milestone.${m.id}.sub`)}</p>
                  <p className="bucket-count num">
                    {t('plan.bucketCount', { done: bucketDone, total: all.length })}
                    {bucketLeftMinutes > 0 && (
                      <> · {t('plan.timeLeft', { time: formatDuration(bucketLeftMinutes, locale) })}</>
                    )}
                  </p>
                </div>
                {open.length > 0 ? (
                  <ul className="task-list">
                    {open.map((rec) => (
                      <TaskRow
                        key={rec.id}
                        rec={rec}
                        done={isActionDone(rec, done)}
                        subProgress={subtaskProgress(rec, done)}
                        leaving={leaving.has(rec.id)}
                        current={panelOpen && sheetId === rec.id}
                        onToggle={(el) => toggleRow(rec, el)}
                        onOpen={() => openTask(rec.id)}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="bucket-done">
                    <b>{t('plan.bucketAllDone', { name: t(`milestone.${m.id}`), n: all.length })}</b>{' '}
                    <BucketWhere onShow={showDone} />
                  </p>
                )}
              </div>
            )
          })}

          {(plan.moreCount > 0 || (full && plan.tier === 0)) && (
            <div className="no-print mt-6">
              {!full && <p className="max-w-[60ch] text-meta text-muted">{t('plan.more.note')}</p>}
              <Button variant="secondary" onClick={toggleFull} className="mt-3">
                {full ? t('plan.more.hide') : tp('plan.more.show', plan.moreCount)}
              </Button>
            </div>
          )}
        </section>

        {/* Done, what is not on the list and why, and first aid. */}
        <section className="mt-8">
          {finished.length > 0 && (
            <Fold
              id="plan-done"
              className="scroll-mt-20"
              summary={
                <>
                  {t('plan.done.title')} <span className="num font-normal text-muted">({finished.length})</span>
                </>
              }
            >
              <ul className="task-list is-done">
                {finished.map((rec) => (
                  <TaskRow
                    key={rec.id}
                    rec={rec}
                    done
                    subProgress={subtaskProgress(rec, done)}
                    leaving={false}
                    current={panelOpen && sheetId === rec.id}
                    onToggle={(el) => toggleRow(rec, el)}
                    onOpen={() => openTask(rec.id)}
                  />
                ))}
              </ul>
            </Fold>
          )}
          {plan.covered.length > 0 && (
            <Fold summary={t('plan.have.title')}>
              <div className="text-meta text-muted">
                <p>{t('plan.have.intro')}</p>
                <ul className="mt-2 space-y-1.5">
                  {plan.covered.map((c) => (
                    <li key={c.id} className="flex gap-2">
                      <Icon name="check" className="icon-sm mt-0.5 text-good" />
                      {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            </Fold>
          )}
          <Fold summary={t('plan.skip.title')}>
            <div className="text-meta text-muted">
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
          </Fold>
          <Fold summary={t('plan.help.title')}>
            <HelpSteps />
          </Fold>
        </section>

        {/* Footer */}
        <section className="no-print mt-8">
          <p className="max-w-[60ch] text-meta text-muted">{t('plan.footer')}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button onClick={handleExport}>
              <Icon name="download" className="icon-sm" />
              {t('plan.save')}
            </Button>
            {isDemo ? (
              <ButtonLink to="/assessment" variant="secondary">
                {t('plan.startOwnAssessment')}
              </ButtonLink>
            ) : (
              <ButtonLink to="/answers" variant="secondary">
                {t('plan.editAnswers')}
              </ButtonLink>
            )}
          </div>
          <p className="mt-2 text-caption text-muted">{t('plan.saveNote')}</p>

          {!isDemo && (
            <div className="erase-row">
              <div className="min-w-0 flex-1">
                <p className="text-meta font-semibold">{t('erase.title')}</p>
                <p className="text-caption text-muted">{t('erase.hint')}</p>
              </div>
              <HoldToErase onConfirm={erase} />
            </div>
          )}
        </section>
      </main>

      <TaskSheet
        action={sheetAction}
        actions={plan.actions}
        done={done}
        onClose={closeTask}
        onSetSubtask={(a, i, v) => applyDone(a, setSubtaskDone(a, done, i, v), 'detail')}
        onSetDone={(a, v) => applyDone(a, setActionDone(a, done, v), 'detail')}
        onOpenOther={openTask}
        returnFocus={() =>
          lastSheetId.current
            ? document.querySelector<HTMLElement>(`[data-title="${lastSheetId.current}"]`)
            : null
        }
      />
      <Celebration
        open={celebrating}
        score={earned}
        max={MAX_POINTS}
        onClose={() => setCelebrating(false)}
        onSave={handleExport}
      />
    </div>
  )
}

/** "They are in Done at the bottom of your plan." with Done as a link. */
function BucketWhere({ onShow }: { onShow: () => void }) {
  const { t } = useT()
  const [before, after] = t('plan.bucketWhere', { link: '\u0000' }).split('\u0000')
  return (
    <>
      {before}
      <button type="button" onClick={onShow} className="text-link no-print">
        {t('plan.done.title')}
      </button>
      <span className="print-only inline">{t('plan.done.title')}</span>
      {after}
    </>
  )
}
