import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { badgeMeta } from '../lib/badges'
import { buildPlan, getAllUrgentActions, tierBasis, tierLevels, tierSummaries } from '../lib/engine'
import { MILESTONES } from '../lib/milestones'
import * as store from '../lib/storage'
import type { ActionBadge, Answers, MilestoneId, PlannedAction, ThreatStatus } from '../lib/types'
import { Brand, Button, ButtonLink, Fold, HelpLink } from '../components/ui'
import { Icon } from '../components/Icon'
import { LanguagePicker } from '../components/LanguagePicker'
import { MotionControl } from '../components/MotionControl'
import { ScoreArc } from '../components/ScoreArc'
import { Odometer } from '../components/Odometer'
import { EmergencySheet } from '../components/EmergencySheet'
import { useT } from '../i18n'
import { pickStarter } from '../lib/starter'
import { usePageTitle } from '../lib/usePageTitle'
import { prefersReducedMotion } from '../lib/motion'
import { isReducedMotion } from '../lib/motionMode'
import { dismissToast, toast } from '../lib/toast'
import { useMediaQuery } from '../lib/useMediaQuery'
import { RiskDial } from '../components/RiskDial'
import { litShare, visualLit } from '../lib/lantern'
import { lanternEmberBurst, useLanternLit } from '../lib/useLanternEffects'
import { PANEL_QUERY, TaskSheet } from '../components/TaskSheet'
import { Check } from '../components/TaskDetail'
import { Celebration } from '../components/Celebration'
import { HoldToErase } from '../components/HoldToErase'
import { HelpSteps } from '../components/HelpSteps'
import { THREAT_ICON } from '../lib/icons'
import { formatDuration } from '../lib/duration'
import { buildCheckupIcs, downloadBlob, renderScoreCardCanvas } from '../lib/offlineExports'
import {
  earnedPoints,
  filterSprintActions,
  isActionDone,
  setActionDone,
  setSubtaskDone,
  sprintStats,
  subtaskKey,
  subtaskProgress,
  threatStatus,
} from '../lib/progress'
import '../styles/plan.css'

const MAX_POINTS = 1000
// Matches task-leave in plan.css: tick draws (180ms), row fades (200ms), list closes (200ms).
const LEAVE_MS = 580
const ERASE_UNDO_MS = 10_000

const step3 = (v: number) => Math.max(1, Math.min(3, Math.round(v))) as 1 | 2 | 3

const centreOf = (el: Element | null) => {
  if (!el || el === document.body) return null
  const r = el.getBoundingClientRect()
  return r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null
}

function categoryClass(rec: PlannedAction): string {
  if (rec.urgent) return 'cat-urgent'
  const b: ActionBadge | undefined = rec.badges[0]
  if (b === 'do-first') return 'cat-foundation'
  if (b === 'best-value') return 'cat-value'
  if (b === 'biggest-shield') return 'cat-shield'
  if (b === 'easiest') return 'cat-easy'
  return 'cat-plain'
}

function scoreTierKey(score: number): 'plan.tier.dim' | 'plan.tier.warming' | 'plan.tier.steady' | 'plan.tier.bright' | 'plan.tier.full' {
  if (score >= 900) return 'plan.tier.full'
  if (score >= 650) return 'plan.tier.bright'
  if (score >= 400) return 'plan.tier.steady'
  if (score >= 150) return 'plan.tier.warming'
  return 'plan.tier.dim'
}

function statusKey(s: ThreatStatus): 'plan.threat.exposed' | 'plan.threat.improving' | 'plan.threat.covered' {
  if (s === 'covered') return 'plan.threat.covered'
  if (s === 'improving') return 'plan.threat.improving'
  return 'plan.threat.exposed'
}

/** One task as a color-coded list row with >=44x44px checkbox, hover/focus preview,
 *  and optional 2026 update chip. */
function TaskRow({
  rec,
  done,
  subProgress,
  leaving,
  current,
  onToggle,
  onOpen,
  onPreview,
}: {
  rec: PlannedAction
  done: boolean
  subProgress: { completed: number; total: number }
  leaving: boolean
  current: boolean
  onToggle: (origin: HTMLElement) => void
  onOpen: () => void
  onPreview?: (id: string | null) => void
}) {
  const { t, locale } = useT()
  const ref = useRef<HTMLLIElement>(null)
  const badge = rec.badges[0] ? badgeMeta(rec.badges[0], locale) : null
  const catCls = categoryClass(rec)

  useLayoutEffect(() => {
    if (leaving && ref.current) ref.current.style.setProperty('--h', `${ref.current.offsetHeight}px`)
  }, [leaving])

  return (
    <li
      ref={ref}
      id={`action-${rec.id}`}
      className={`task-row ${catCls}${leaving ? ' is-leaving' : ''}${current ? ' is-current' : ''}`}
      onMouseEnter={() => !done && onPreview?.(rec.id)}
      onMouseLeave={() => onPreview?.(null)}
      onFocus={() => !done && onPreview?.(rec.id)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onPreview?.(null)
      }}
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
        <div className="task-tags flex flex-wrap items-center gap-1.5">
          {rec.urgent && (
            <span className="cat-pill">{t('plan.emergency.urgentBadge')}</span>
          )}
          {!rec.urgent && badge && (
            <span className="cat-pill" title={badge.hint}>
              {badge.label}
            </span>
          )}
          {rec.is2026 && (
            <span className="badge-2026">{t('plan.badge2026')}</span>
          )}
          {!done && subProgress.completed > 0 && (
            <span className="num text-caption text-muted">
              {subProgress.completed}/{subProgress.total}
            </span>
          )}
          <span className="task-meta-inline task-time num">{rec.time}</span>
          {rec.points > 0 && (
            <span className="task-meta-inline task-points-inline num">{t('points.count', { points: rec.points })}</span>
          )}
        </div>
      </div>
      <span className="task-time num">{rec.time}</span>
      {rec.points > 0 ? (
        <span className="task-points num" aria-label={t('points.count', { points: rec.points })}>
          <span className="task-points-short" aria-hidden="true">
            {rec.points}
          </span>
          <span className="task-points-full" aria-hidden="true">
            {t('points.count', { points: rec.points })}
          </span>
        </span>
      ) : (
        <span className="task-points num" aria-hidden="true" />
      )}
    </li>
  )
}

function HeaderActions({ isDemo }: { isDemo: boolean }) {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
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
        <Link to="/assessment" className="link link-accent">
          {t('plan.startOwn')}
        </Link>
      ) : (
        <Link to="/answers" className="link">
          {t('plan.editAnswers')}
        </Link>
      )}
    </>
  )

  return (
    <>
      <nav className="hidden items-center gap-4 md:flex">
        {items}
        <LanguagePicker />
      </nav>
      <div ref={wrap} className="relative md:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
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

  const [answers] = useState<Answers>(() => demo ?? store.load().answers)
  const [done, setDone] = useState<Record<string, boolean>>(() => (demo ? {} : store.load().done))
  const [full, setFull] = useState<boolean>(() => (demo ? false : store.loadFull()))

  const plan = useMemo(() => buildPlan(answers, locale, { full }), [answers, locale, full])
  usePageTitle(isDemo ? t('plan.samplePageTitle') : t('plan.pageTitle'))

  // Phase 1 + Phase 2 interactive controls
  const [sprintMode, setSprintMode] = useState(false)
  const [emergencyOn, setEmergencyOn] = useState(() => plan.urgentActions.length > 0)
  const [previewTaskId, setPreviewTaskId] = useState<string | null>(null)
  const [showEmergencySheet, setShowEmergencySheet] = useState(false)

  // Urgent actions shown in the pinned "Act right now" crimson strip
  const urgentActions = useMemo(() => {
    if (!emergencyOn) return []
    if (plan.urgentActions.length > 0) return plan.urgentActions
    return getAllUrgentActions(locale)
  }, [emergencyOn, plan.urgentActions, locale])

  const allTaskLookup = useMemo(() => [...urgentActions, ...plan.actions], [urgentActions, plan.actions])

  const earned = earnedPoints(plan.actions, done)
  const completed = plan.actions.filter((r) => isActionDone(r, done)).length
  const total = plan.actions.length
  const totalMinutes = plan.actions.reduce((sum, a) => sum + a.minutes, 0)
  const remainingMinutes = plan.actions.reduce((sum, a) => sum + (isActionDone(a, done) ? 0 : a.minutes), 0)

  const glow = plan.actions.reduce((sum, a) => {
    if (isActionDone(a, done)) return sum + a.points
    const sub = subtaskProgress(a, done)
    return sum + (sub.total > 0 ? (a.points * sub.completed) / sub.total : 0)
  }, 0)
  const [shownGlow, sparkFrom] = useLanternLit(glow, MAX_POINTS)
  const lit = visualLit(litShare(shownGlow, MAX_POINTS))

  const previewAction = useMemo(
    () => (previewTaskId ? plan.actions.find((a) => a.id === previewTaskId && !isActionDone(a, done)) ?? null : null),
    [previewTaskId, plan.actions, done],
  )
  const previewThreatIds = useMemo(() => new Set(previewAction?.threats ?? []), [previewAction])

  const levels = tierLevels(locale)
  const visibleActions = useMemo(() => filterSprintActions(plan.actions, sprintMode), [plan.actions, sprintMode])
  const sprint = useMemo(() => sprintStats(plan.actions, done), [plan.actions, done])
  const startWith = useMemo(() => pickStarter(visibleActions, done), [visibleActions, done])

  // Open task sheet (?task=id) supports both regular and urgent actions
  const taskParam = params.get('task')
  const sheetAction = allTaskLookup.find((a) => a.id === taskParam) ?? null
  const sheetId = sheetAction?.id ?? null
  const lastSheetId = useRef<string | null>(sheetId)
  useEffect(() => {
    if (sheetId) lastSheetId.current = sheetId
  }, [sheetId])
  const pushed = (location.state as { task?: boolean } | null)?.task === true

  const openTask = useCallback(
    (id: string) => {
      if (id === sheetId) return
      navigate({ search: `?task=${encodeURIComponent(id)}` }, { replace: !!sheetId, state: { task: sheetId ? pushed : true } })
    },
    [navigate, sheetId, pushed],
  )
  const closeTask = useCallback(() => {
    if (!sheetId) return
    if (pushed) navigate(-1)
    else navigate({ search: '' }, { replace: true })
  }, [navigate, sheetId, pushed])

  // Finishing a task (180ms tick draw, 580ms exit into Done, bucket-cleared stamp + ember burst)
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

  const focusNext = useRef<string | null>(null)
  useEffect(() => {
    if (!focusNext.current) return
    const sel = focusNext.current
    focusNext.current = null
    document.querySelector<HTMLElement>(sel)?.focus({ preventScroll: true })
  })

  const buckets = useMemo(() => {
    const map: Record<MilestoneId, PlannedAction[]> = { today: [], week: [], later: [] }
    for (const a of visibleActions) map[a.milestone].push(a)
    return map
  }, [visibleActions])

  const handleExportHtml = useCallback(() => {
    void import('../lib/export').then(({ exportReport }) => exportReport(plan, done, locale))
  }, [plan, done, locale])

  const handleDownloadIcs = useCallback(() => {
    const ics = buildCheckupIcs(plan, locale)
    downloadBlob(new Blob([ics], { type: 'text/calendar;charset=utf-8' }), 'risklantern-6-month-checkup.ics')
    toast(t('plan.exports.icsToast'))
  }, [plan, locale, t])

  const handleDownloadScoreCard = useCallback(() => {
    const tierLabel = t(scoreTierKey(earned))
    const canvas = renderScoreCardCanvas({
      score: earned,
      maxPoints: MAX_POINTS,
      tierLabel,
      completed,
      total,
      subtitle: t('export.card.subtitle', { done: completed, total }),
      footerNote: t('export.card.footer'),
    })
    canvas.toBlob((blob) => {
      if (!blob) return
      downloadBlob(blob, 'risklantern-score-card.png')
      toast(t('plan.exports.cardToast'))
    }, 'image/png')
  }, [earned, completed, total, t])

  const handlePrintEmergencySheet = useCallback(() => {
    setShowEmergencySheet(true)
    const cleanup = () => {
      document.body.classList.remove('printing-emergency-sheet')
      window.removeEventListener('afterprint', cleanup)
    }
    window.addEventListener('afterprint', cleanup)
    requestAnimationFrame(() => {
      document.body.classList.add('printing-emergency-sheet')
      window.print()
      setTimeout(cleanup, 1500)
    })
  }, [])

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
    if (previewTaskId === rec.id) setPreviewTaskId(null)
    if (wasDone && !nowDone) {
      dismissToast()
      return
    }
    if (wasDone || !nowDone) return

    const quick = prefersReducedMotion() || isReducedMotion()
    if (!rec.urgent) {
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
    }

    // Check if completing this task just cleared its entire bucket
    const bucketTasks = rec.urgent
      ? urgentActions
      : plan.actions.filter((a) => a.milestone === rec.milestone)
    const bucketJustCleared =
      bucketTasks.length > 0 &&
      bucketTasks.some((a) => !isActionDone(a, done)) &&
      bucketTasks.every((a) => isActionDone(a, next))

    const before = done
    if (bucketJustCleared) {
      const bucketName = rec.urgent
        ? t('plan.emergency.pill')
        : t(`milestone.${rec.milestone}` as 'milestone.today' | 'milestone.week' | 'milestone.later')
      lanternEmberBurst(18, 90)
      toast(t('plan.bucketCleared', { bucket: bucketName }), {
        action: { label: t('action.undo'), onClick: () => undoFinish(rec, before) },
      })
    } else {
      toast(t('plan.toast.done', { title: rec.title, points: rec.points }), {
        action: { label: t('action.undo'), onClick: () => undoFinish(rec, before) },
      })
    }

    if (from === 'row' && origin instanceof HTMLElement && origin.dataset.check === rec.id && !rec.urgent) {
      const open = buckets[rec.milestone].filter((a) => a.id !== rec.id && !isActionDone(a, next))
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
    el.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() || isReducedMotion() ? 'auto' : 'smooth' })
    el.querySelector('summary')?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (isDemo) return
    if (Object.keys(answers).length === 0) {
      navigate('/assessment', { replace: true })
      return
    }
    store.save({ answers, done })
  }, [answers, done, navigate, isDemo])

  if (Object.keys(answers).length === 0) return null

  function toggleFull() {
    const next = !full
    setFull(next)
    if (!isDemo) store.saveFull(next)
  }

  function erase() {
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
  const tierLabel = t(scoreTierKey(earned))
  const topThreats = plan.threats.slice(0, 5)
  const urgentDoneCount = urgentActions.filter((a) => isActionDone(a, done)).length

  return (
    <div
      className={`plan min-h-screen${panelOpen ? ' panel-open' : ''}`}
      style={{ ['--lit' as string]: lit }}
    >
      <header className="no-print plan-shell flex flex-wrap items-center justify-between gap-2 py-4 md:pt-6">
        <Brand />
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <MotionControl />
          <HelpLink compact />
          <HeaderActions isDemo={isDemo} />
        </div>
      </header>

      <main className="plan-shell pb-16">
        {/* Single compact mobile sticky score bar (hidden on desktop >=960px, z-index 40) */}
        <div className="mobile-arc-bar no-print" data-mobile-arc-bar="true">
          <div className="mobile-arc-card">
            <div data-lantern-mark="">
              <ScoreArc
                score={earned}
                maxPoints={MAX_POINTS}
                previewPoints={previewAction?.points ?? 0}
                compact
                label={t('plan.score.label')}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline gap-1.5">
                <b className="font-display text-h2 font-extrabold text-accent-text">
                  <Odometer value={earned} />
                </b>
                <span className="num text-meta text-muted">{t('plan.score.of', { max: MAX_POINTS })}</span>
              </p>
              <p className="mobile-arc-meta mt-0.5 text-caption text-muted">
                <span className="mobile-arc-meta-item">
                  {tierLabel}
                  <span aria-hidden="true" className="mobile-arc-sep"> ·</span>
                </span>
                <span className="mobile-arc-meta-item">
                  {t('plan.score.tasks', { done: completed, total })}
                  <span aria-hidden="true" className="mobile-arc-sep"> ·</span>
                </span>
                <span className="mobile-arc-meta-item">
                  <Odometer value={remainingMinutes} className="font-semibold text-ink" />{' '}
                  {t('plan.progress.minutesUnit')}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="plan-grid">
          {/* Left main column */}
          <div className="min-w-0">
            {isDemo && (
              <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-x-5 rounded-card border border-accent-line bg-accent-bg px-4 pt-2.5 pb-1">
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

            {/* Plan toolbar: 15-minute sprint + Active emergency toggle */}
            <div className="plan-toolbar no-print">
              <button
                type="button"
                aria-pressed={sprintMode}
                data-sprint-toggle="true"
                onClick={() => setSprintMode((v) => !v)}
                className={`toggle-pill${sprintMode ? ' is-active' : ''}`}
              >
                {sprintMode ? t('plan.sprint.active') : t('plan.sprint.toggle')}
              </button>
              <button
                type="button"
                aria-pressed={emergencyOn}
                data-emergency-toggle="true"
                onClick={() => setEmergencyOn((v) => !v)}
                className={`toggle-pill is-urgent${emergencyOn ? ' is-active' : ''}`}
              >
                {emergencyOn ? t('plan.emergency.on') : t('plan.emergency.off')}
              </button>
            </div>

            {sprintMode && (
              <div className="sprint-banner no-print" role="status" data-sprint-banner="true">
                {t('plan.sprint.summary', {
                  done: sprint.completed,
                  total: sprint.total,
                  time: formatDuration(sprint.minutesLeft, locale),
                  points: sprint.pointsLeft,
                })}
              </div>
            )}

            {/* Pinned "Act right now" crimson emergency strip */}
            {emergencyOn && urgentActions.length > 0 && (
              <section
                aria-labelledby="act-now-heading"
                className="act-now-card"
                data-act-now-strip="true"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="act-now-pill">{t('plan.emergency.pill')}</span>
                    <h2 id="act-now-heading" className="text-h3 font-extrabold text-harm">
                      {t('plan.emergency.title')}
                    </h2>
                  </div>
                  <span className="num text-caption font-semibold text-harm">
                    {t('plan.score.tasks', { done: urgentDoneCount, total: urgentActions.length })}
                  </span>
                </div>
                <p className="mt-1.5 text-meta text-muted">{t('plan.emergency.sub')}</p>
                <ul className="task-list mt-3">
                  {urgentActions.map((rec) => (
                    <TaskRow
                      key={rec.id}
                      rec={rec}
                      done={isActionDone(rec, done)}
                      subProgress={subtaskProgress(rec, done)}
                      leaving={false}
                      current={sheetId === rec.id}
                      onToggle={(el) => toggleRow(rec, el)}
                      onOpen={() => openTask(rec.id)}
                    />
                  ))}
                </ul>
              </section>
            )}

            {/* Ranked risks with Exposed / Improving / Covered + Before/After impact preview */}
            <section className="pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-h2 font-extrabold">{t('plan.heading')}</h2>
                <span className="num text-caption text-muted">
                  {topThreats.filter(({ threat }) => threatStatus(plan, threat.id, done).status === 'covered').length} / {topThreats.length}{' '}
                  {t('plan.threat.covered').toLowerCase()}
                </span>
              </div>
              <ol className="mt-4">
                {topThreats.map(({ threat, likelihood, impact }) => {
                  const st = threatStatus(plan, threat.id, done)
                  const defenders = plan.actions.filter((a) => a.threats.includes(threat.id))
                  const remaining = st.total - st.done
                  const isPreview = previewThreatIds.has(threat.id)
                  return (
                    <li key={threat.id} className={`risk-item${isPreview ? ' is-preview' : ''}`} data-risk-id={threat.id}>
                      <details className="fold fold-top risk">
                        <summary>
                          <span className="risk-icon" aria-hidden="true">
                            <Icon name={THREAT_ICON[threat.id] ?? 'alert'} className="icon-sm text-muted" />
                          </span>
                          <span className="risk-copy">
                            <span className="risk-title font-display font-bold">{threat.name}</span>
                            <span className="risk-meta">
                              <span className={`risk-status-pill is-${st.status}`} data-threat-status={st.status}>
                                {t(statusKey(st.status))}
                              </span>
                              <span className="pill pill-likely">{t(`risk.likely.${step3(likelihood)}` as 'risk.likely.1' | 'risk.likely.2' | 'risk.likely.3')}</span>
                              <span className="pill pill-harm">{t(`risk.harm.${step3(impact)}` as 'risk.harm.1' | 'risk.harm.2' | 'risk.harm.3')}</span>
                            </span>
                          </span>
                          <Icon name="chevronRight" className="fold-chevron" />
                        </summary>
                        <div className="fold-body space-y-3">
                          <p className="text-meta text-muted">{threat.blurb}</p>

                          {/* Before / After threat impact preview */}
                          <div className="risk-before-after" data-before-after={threat.id}>
                            <span className="font-semibold text-ink">{t('plan.threat.beforeAfter')}:</span>
                            <span className="text-muted">{t('plan.threat.nowLabel')}</span>
                            <span className={`risk-status-pill is-${st.status}`}>{t(statusKey(st.status))}</span>
                            <span aria-hidden="true">-&gt;</span>
                            <span className="text-muted">{t('plan.threat.afterLabel')}</span>
                            <span className="risk-status-pill is-covered">{t('plan.threat.covered')}</span>
                            <span className="text-muted">
                              {remaining === 0 && st.total > 0
                                ? t('plan.threat.allStepsDone')
                                : t('plan.threat.stepsRemaining', { remaining, total: st.total })}
                            </span>
                          </div>

                          {defenders.length > 0 && (
                            <p className="text-meta">
                              <span className="text-muted">{t('plan.addressedBy')} </span>
                              {defenders.map((a, i) => (
                                <span key={a.id}>
                                  {i > 0 && ', '}
                                  <button type="button" onClick={() => openTask(a.id)} className="text-link">
                                    {a.title}
                                  </button>
                                </span>
                              ))}
                            </p>
                          )}
                        </div>
                      </details>
                    </li>
                  )
                })}
              </ol>

              {plan.worries.length > 0 && (
                <div className="mt-4">
                  <Fold summary={tp('plan.worries.title', plan.worries.length)}>
                    <ul className="space-y-2.5 text-meta">
                      {plan.worries.map((w) => (
                        <li key={w.worryId} className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <b className="font-semibold">{w.label}</b> · {w.threatName}
                          </span>
                          <span className="chip">{t(`plan.worries.${w.verdict}` as 'plan.worries.high' | 'plan.worries.mid' | 'plan.worries.low', { rank: w.rank, total: w.total })}</span>
                        </li>
                      ))}
                    </ul>
                  </Fold>
                </div>
              )}
            </section>

            {/* Your tasks */}
            <section className="pt-10">
              <h2 className="text-h2 font-extrabold">{t('plan.tasks')}</h2>

              {startWith && (
                <button
                  type="button"
                  onClick={() => openTask(startWith.id)}
                  className="start-card no-print mt-4"
                >
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-display text-body font-bold text-ink">
                      {t('plan.startHere', { title: startWith.title })}
                    </span>
                  </span>
                  <span className="btn btn-primary shrink-0">
                    {t('plan.openSteps')}
                    <Icon name="arrowRight" className="icon-sm" />
                  </span>
                </button>
              )}

              {/* Category colour legend */}
              <div className="cat-legend mt-4">
                <span className="cat-pill cat-foundation">{badgeMeta('do-first', locale).label}</span>
                <span className="cat-pill cat-value">{badgeMeta('best-value', locale).label}</span>
                <span className="cat-pill cat-shield">{badgeMeta('biggest-shield', locale).label}</span>
                <span className="cat-pill cat-easy">{badgeMeta('easiest', locale).label}</span>
              </div>

              {sprintMode && visibleActions.every((a) => isActionDone(a, done)) && (
                <p className="mt-5 rounded-card border border-line bg-surface p-4 text-meta text-muted">
                  {t('plan.sprint.empty')}
                </p>
              )}

              {MILESTONES.map((m) => {
                const all = buckets[m.id]
                if (all.length === 0) return null
                const open = all.filter((a) => !isActionDone(a, done) || leaving.has(a.id))
                const doneCount = all.length - all.filter((a) => !isActionDone(a, done)).length
                const bucketMinutesLeft = all.reduce((s, a) => s + (isActionDone(a, done) ? 0 : a.minutes), 0)
                return (
                  <div key={m.id} className="mt-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 id={`bucket-${m.id}`} tabIndex={-1} className="text-h3 font-extrabold">
                          {t(`milestone.${m.id}` as 'milestone.today' | 'milestone.week' | 'milestone.later')}
                        </h3>
                        <p className="text-caption text-muted">
                          {t(`milestone.${m.id}.sub` as 'milestone.today.sub' | 'milestone.week.sub' | 'milestone.later.sub')}
                        </p>
                      </div>
                      <span className="num text-caption text-muted">
                        {t('plan.score.tasks', { done: doneCount, total: all.length })}
                        {bucketMinutesLeft > 0 && <> · {t('plan.timeLeft', { time: formatDuration(bucketMinutesLeft, locale) })}</>}
                      </span>
                    </div>

                    <div className="meter mt-2" aria-hidden="true">
                      <i style={{ transform: `scaleX(${all.length > 0 ? doneCount / all.length : 0})` }} />
                    </div>

                    {open.length > 0 ? (
                      <ul className="task-list mt-3">
                        {open.map((rec) => (
                          <TaskRow
                            key={rec.id}
                            rec={rec}
                            done={isActionDone(rec, done)}
                            subProgress={subtaskProgress(rec, done)}
                            leaving={leaving.has(rec.id)}
                            current={sheetId === rec.id}
                            onToggle={(el) => toggleRow(rec, el)}
                            onOpen={() => openTask(rec.id)}
                            onPreview={setPreviewTaskId}
                          />
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-meta text-good">
                        {t('plan.bucketAllDone', { name: t(`milestone.${m.id}` as 'milestone.today' | 'milestone.week' | 'milestone.later'), n: all.length })} <BucketWhere onShow={showDone} />
                      </p>
                    )}
                  </div>
                )
              })}

              {plan.moreCount > 0 && (
                <div className="mt-6">
                  <Button variant="secondary" onClick={toggleFull}>
                    {tp('plan.more.show', plan.moreCount)}
                  </Button>
                </div>
              )}

              {/* Done fold */}
              {finished.length > 0 && (
                <div className="mt-8">
                  <Fold id="plan-done" summary={`${t('plan.done.title')} (${finished.length})`}>
                    <ul className="task-list">
                      {finished.map((rec) => (
                        <TaskRow
                          key={rec.id}
                          rec={rec}
                          done
                          subProgress={subtaskProgress(rec, done)}
                          leaving={false}
                          current={sheetId === rec.id}
                          onToggle={(el) => toggleRow(rec, el)}
                          onOpen={() => openTask(rec.id)}
                        />
                      ))}
                    </ul>
                  </Fold>
                </div>
              )}

              {/* What your risk level means (preserves draggable semicircular RiskDial) */}
              <div className="mt-6">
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

              {/* Covered & skipped notes */}
              {(plan.covered.length > 0 || plan.skipped.length > 0) && (
                <div className="mt-4">
                  <Fold summary={t('plan.have.title')}>
                    {plan.covered.length > 0 && (
                      <div className="mb-4">
                        <p className="text-meta font-semibold">{t('plan.have.intro')}</p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-meta text-muted">
                          {plan.covered.map((n) => (
                            <li key={n.id}>{n.title}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {plan.skipped.length > 0 && (
                      <div>
                        <p className="text-meta font-semibold">{t('plan.skip.level')}</p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-meta text-muted">
                          {plan.skipped.map((n) => (
                            <li key={n.id}>{n.title}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Fold>
                </div>
              )}

              {/* 3 Offline Client-Side Exports (zero external requests) */}
              <section className="exports-card no-print" aria-labelledby="offline-exports-heading">
                <h2 id="offline-exports-heading" className="text-h3 font-extrabold">
                  {t('plan.exports.heading')}
                </h2>
                <p className="mt-1 text-meta text-muted">{t('plan.exports.lead')}</p>
                <div className="exports-actions">
                  <button
                    type="button"
                    data-export-sheet="true"
                    onClick={handlePrintEmergencySheet}
                    className="btn btn-primary"
                  >
                    <Icon name="printer" className="icon-sm" />
                    {t('plan.exports.sheetBtn')}
                  </button>
                  <button
                    type="button"
                    data-export-ics="true"
                    onClick={handleDownloadIcs}
                    className="btn btn-secondary"
                  >
                    <Icon name="download" className="icon-sm" />
                    {t('plan.exports.icsBtn')}
                  </button>
                  <button
                    type="button"
                    data-export-card="true"
                    onClick={handleDownloadScoreCard}
                    className="btn btn-secondary"
                  >
                    <Icon name="download" className="icon-sm" />
                    {t('plan.exports.cardBtn')}
                  </button>
                </div>
              </section>

              {/* Printable 1-page Emergency Sheet (always rendered in DOM for print, expandable on screen) */}
              <div className={`mt-6${showEmergencySheet ? '' : ' hidden print:block'}`}>
                <EmergencySheet onPrint={handlePrintEmergencySheet} />
              </div>

              {/* Help steps & existing save/edit/erase footer */}
              <div className="mt-6 no-print">
                <Fold summary={t('help.link')}>
                  <HelpSteps />
                </Fold>
              </div>

              <section className="no-print mt-8 border-t border-line pt-6">
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={handleExportHtml}>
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
            </section>
          </div>

          {/* Single sticky desktop right-hand Arc Progress Panel (>=960px) */}
          <aside className="arc-panel no-print" aria-labelledby="desktop-progress-heading" data-desktop-arc-panel="true">
            <h2 id="desktop-progress-heading" className="arc-panel-eyebrow">
              {t('plan.progress.eyebrow')}
            </h2>

            <div className="mt-2" data-lantern-mark="">
              <ScoreArc
                score={earned}
                maxPoints={MAX_POINTS}
                previewPoints={previewAction?.points ?? 0}
                label={t('plan.score.label')}
              />
            </div>

            <div className="arc-panel-score">
              <p>
                <b className="arc-panel-score-num">
                  <Odometer value={earned} />
                </b>{' '}
                <span className="num text-meta">{t('plan.score.of', { max: MAX_POINTS })}</span>
              </p>
              <span className="arc-tier-pill">{tierLabel}</span>
              {previewAction && (
                <p className="mt-1.5 text-caption font-semibold text-good" data-preview-label="true">
                  {t('plan.progress.previewGain', { points: previewAction.points })}
                </p>
              )}
            </div>

            <div className="arc-stat-grid">
              <div className="arc-stat-card">
                <p className="arc-stat-label">{t('plan.progress.timeLeftLabel')}</p>
                <p className="arc-stat-val num">
                  <Odometer value={remainingMinutes} /> {t('plan.progress.minutesUnit')}
                </p>
              </div>
              <div className="arc-stat-card">
                <p className="arc-stat-label">{t('plan.progress.tasksDoneLabel')}</p>
                <p className="arc-stat-val num">
                  {completed} / {total}
                </p>
              </div>
            </div>

            {/* Compact risk coverage status list */}
            <ul className="mt-4 space-y-2 border-t border-line pt-4">
              {topThreats.map(({ threat }) => {
                const st = threatStatus(plan, threat.id, done)
                const isPreview = previewThreatIds.has(threat.id)
                return (
                  <li
                    key={threat.id}
                    className={`flex items-center justify-between gap-2 rounded-control px-1.5 py-1 text-caption${isPreview ? ' bg-good-bg' : ''}`}
                  >
                    <span className="risk-side-name min-w-0 font-medium text-ink">{threat.name}</span>
                    <span className={`risk-status-pill is-${st.status}`}>{t(statusKey(st.status))}</span>
                  </li>
                )
              })}
            </ul>

            <div className="cat-legend mt-4 justify-center border-t border-line pt-3">
              <span className="cat-pill cat-foundation">{badgeMeta('do-first', locale).label}</span>
              <span className="cat-pill cat-value">{badgeMeta('best-value', locale).label}</span>
              <span className="cat-pill cat-shield">{badgeMeta('biggest-shield', locale).label}</span>
              <span className="cat-pill cat-easy">{badgeMeta('easiest', locale).label}</span>
            </div>
          </aside>
        </div>
      </main>

      <TaskSheet
        action={sheetAction}
        actions={allTaskLookup}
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
        onSave={handleExportHtml}
      />
    </div>
  )
}

function BucketWhere({ onShow }: { onShow: () => void }) {
  const { t } = useT()
  const [before, after] = t('plan.bucketWhere', { link: '\u0000' }).split('\u0000')
  return (
    <>
      {before}
      <button type="button" onClick={onShow} className="text-link no-print">
        {t('plan.done.title')}
      </button>
      {after}
    </>
  )
}
