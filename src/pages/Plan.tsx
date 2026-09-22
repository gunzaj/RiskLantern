import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { buildPlan } from '../lib/engine'
import { MILESTONES } from '../lib/milestones'
import { exportReport } from '../lib/export'
import * as store from '../lib/storage'
import type { ActionBadge, Answers, PlannedAction } from '../lib/types'
import { BADGE_META, Badges, Button, CategoryBadge, Logo, ThreatChip } from '../components/ui'
import { ProgressRail } from '../components/ProgressRail'
import { subtaskProgress, setActionDone } from '../lib/progress'

// Order the jump-to buttons by how much the badge should lead: the things worth
// doing first come first. Module-level so the memo above has a stable dependency.
const BADGE_ORDER: ActionBadge[] = ['do-first', 'easiest', 'best-value', 'biggest-shield']

function RecommendationCard({
  rec,
  done,
  subProgress,
  onToggle,
  onOpen,
}: {
  rec: PlannedAction
  done: boolean
  subProgress: { completed: number; total: number }
  onToggle: () => void
  onOpen: () => void
}) {
  const [open, setOpen] = useState(false)
  const [flash, setFlash] = useState(false)
  const prevDone = useRef(done)

  useEffect(() => {
    if (done && !prevDone.current) {
      setFlash(true)
      const t = setTimeout(() => setFlash(false), 1500)
      prevDone.current = done
      return () => clearTimeout(t)
    }
    prevDone.current = done
  }, [done])

  return (
    <div
      id={`action-${rec.id}`}
      role="button"
      tabIndex={0}
      aria-label={`${rec.title}${done ? ' (done)' : ''}. Open details.`}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
          e.preventDefault()
          onOpen()
        }
      }}
      className={`group relative cursor-pointer scroll-mt-24 overflow-hidden rounded-2xl border bg-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
        done ? 'border-transparent bg-[#fafaf8]' : 'border-ink/10 hover:border-ink/20'
      } ${flash ? 'task-just-done' : ''}`}
    >
      {/* left accent bar */}
      <span
        className={`absolute bottom-3.5 left-0 top-3.5 w-[3px] rounded-r transition-transform duration-300 ease-out ${
          done ? 'scale-y-100 bg-sage-500' : 'scale-y-0 bg-lantern-400 group-hover:scale-y-100'
        }`}
      />
      <span className="spark absolute right-4 top-3.5 font-data text-[11px] font-semibold tracking-widest text-sage-600">
        LIT
      </span>

      <div className="flex items-start gap-4 py-[17px] pl-5 pr-[19px]" onClick={onOpen}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggle()
          }}
          aria-label={done ? `Mark "${rec.title}" as not done` : `Mark "${rec.title}" as done`}
          className={`task-done mt-0.5 grid h-[21px] w-[21px] shrink-0 place-items-center rounded-md border-[1.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
            done ? 'border-sage-500 bg-sage-500' : 'border-ink/20 bg-white hover:border-lantern-500'
          }`}
        >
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
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3
              className={`text-[15.5px] font-semibold tracking-tight ${
                done ? 'text-smoke line-through decoration-ink/20' : ''
              }`}
            >
              {rec.title}
            </h3>
            <Badges badges={rec.badges} />
          </div>
          <p
            className={`mt-1 text-sm leading-relaxed text-stone-500 ${done ? 'opacity-45' : ''}`}
          >
            {rec.why}
          </p>
          <div
            className={`mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-data text-[11px] text-smoke ${
              done ? 'opacity-45' : ''
            }`}
          >
            <CategoryBadge category={rec.category} />
            <span className="font-semibold text-lantern-700">+{rec.points} pts</span>
            <span>{rec.time}</span>
            <ThreatChip id={rec.threats[0]} />
          </div>

          {subProgress.total > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-stone-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${done ? 'bg-sage-500' : 'bg-lantern-400'}`}
                  style={{ width: `${(subProgress.completed / subProgress.total) * 100}%` }}
                />
              </div>
              <span
                className={`shrink-0 font-data text-[11px] ${
                  done ? 'font-semibold text-sage-600' : 'text-smoke'
                }`}
              >
                {subProgress.completed}/{subProgress.total}
                {done ? ' · done' : ' steps'}
              </span>
            </div>
          )}

          {rec.warning && (
            <p className="mt-3 rounded-xl bg-lantern-50 px-3 py-2 text-xs leading-relaxed text-lantern-700 ring-1 ring-inset ring-lantern-200">
              {rec.warning}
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

          <div className="mt-3 flex flex-wrap items-center gap-4 font-data text-xs">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setOpen(!open)
              }}
              className="font-semibold text-lantern-600 hover:text-lantern-700"
              aria-expanded={open}
            >
              {open ? '− Hide steps' : '+ How to do it'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onOpen()
              }}
              className="text-smoke hover:text-ink"
            >
              Full details →
            </button>
          </div>
        </div>
      </div>
    </div>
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

  const plan = useMemo(() => buildPlan(answers), [answers])

  const earned = plan.actions.reduce((sum, r) => sum + (done[r.id] ? r.points : 0), 0)
  const completed = plan.actions.filter((r) => done[r.id]).length

  const unlockThreshold = Math.min(5, plan.actions.length)

  const jumpTargets = useMemo(
    () =>
      plan.actions
        .filter((a) => !done[a.id] && a.badges.length > 0)
        .sort(
          (a, b) =>
            BADGE_ORDER.indexOf(a.badges[0]) - BADGE_ORDER.indexOf(b.badges[0]),
        ),
    [plan, done],
  )

  const scrollToAction = (id: string) => {
    const el = document.getElementById(`action-${id}`)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('jump-flash')
    setTimeout(() => el.classList.remove('jump-flash'), 1800)
  }

  const heroRef = useRef<HTMLElement>(null)
  const [railVisible, setRailVisible] = useState(false)

  // A top risk is "covered" once every action defending it is done.
  const coveredThreats = useMemo(() => {
    const map: Record<string, boolean> = {}
    for (const t of plan.threats.slice(0, 4)) {
      const defenders = plan.actions.filter((a) => a.threats.includes(t.threat.id))
      map[t.threat.id] =
        defenders.length > 0 && defenders.every((a) => !!done[a.id])
    }
    return map
  }, [plan, done])

  useEffect(() => {
    if (Object.keys(answers).length === 0) {
      navigate('/assessment', { replace: true })
      return
    }
    store.save({ answers, done })
  }, [answers, done, navigate])

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--lit',
      plan.actions.length ? String(completed / plan.actions.length) : '0',
    )
  }, [completed, plan.actions.length])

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
      <ProgressRail
        visible={railVisible || completed > 0}
        completed={completed}
        total={plan.actions.length}
        earned={earned}
        maxPoints={1000}
        threshold={unlockThreshold}
      />
      <header className="no-print mx-auto flex max-w-3xl items-center justify-between px-6 py-5 md:pt-16">
        <Link to="/" className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-display text-lg font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => window.print()}>
            Save as PDF
          </Button>
          <Button variant="secondary" onClick={() => navigate('/assessment', { state: { answers } })}>
            Edit answers
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 max-md:pb-36">
        {/* Night band: tier, summary, personas, biggest risks */}
        <section ref={heroRef} className="night-panel scroll-mt-24">
          <div className="p-7 sm:p-8">
            <p className="font-data text-[10.5px] font-semibold uppercase tracking-[0.18em] text-lantern-400 opacity-85">
              {plan.tierName}
            </p>
            <h1 className="mt-2 max-w-[16ch] text-[27px] font-extrabold leading-[1.08] tracking-tight sm:text-4xl sm:tracking-[-0.03em]">
              Here's what actually matters for you
            </h1>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#efe9e1]/60">
              {plan.tierSummary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {plan.personas.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-nightline px-2.5 py-1 text-xs text-[#efe9e1]/70"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="mt-7 border-t border-nightline pt-6">
              <h2 className="text-[15px] font-semibold text-[#efe9e1]/80">
                Your four biggest risks, ranked
              </h2>
              {plan.threats.slice(0, 4).map(({ threat }, i) => (
                <div
                  key={threat.id}
                  className={`flex items-start gap-4 border-b border-white/5 py-3.5 last:border-b-0 ${
                    coveredThreats[threat.id] ? 'opacity-35' : ''
                  }`}
                >
                  <span className="w-3.5 shrink-0 pt-0.5 font-data text-xs text-lantern-400 opacity-55">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold leading-snug">{threat.name}</p>
                    <p className="mt-0.5 max-w-[54ch] text-[13px] leading-relaxed text-[#efe9e1]/50 max-sm:hidden">
                      {threat.blurb}
                    </p>
                  </div>
                  {coveredThreats[threat.id] && (
                    <span className="shrink-0 pt-1 font-data text-[10px] uppercase tracking-[0.1em] text-[#9fcfae]">
                      covered
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Worries answered, not swallowed: each thing the user said worried
                them, checked against where that threat actually ranks for them. */}
            {plan.worries.length > 0 && (
              <div className="mt-7 border-t border-nightline pt-6">
                <h2 className="text-[15px] font-semibold text-[#efe9e1]/80">
                  What you said worries you
                </h2>
                <p className="mt-1 max-w-[54ch] text-[13px] leading-relaxed text-[#efe9e1]/45">
                  Here is where each one really sits for someone in your position. Some deserve the
                  worry; some are lower than most people expect.
                </p>
                <div className="mt-4 space-y-3">
                  {plan.worries.map((w) => (
                    <div key={w.worryId} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 font-data text-[10px] font-bold uppercase tracking-[0.08em] ${
                          w.verdict === 'high'
                            ? 'bg-lantern-400 text-ink'
                            : w.verdict === 'mid'
                              ? 'bg-white/10 text-[#efe9e1]/70'
                              : 'bg-sage-500/25 text-[#9fcfae]'
                        }`}
                      >
                        {w.verdict === 'high' ? 'real risk' : w.verdict === 'mid' ? 'real' : 'lower'}
                      </span>
                      <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-[#efe9e1]/70">
                        <span className="font-semibold text-[#efe9e1]/90">{w.label}</span>
                        {' — '}
                        {w.verdict === 'high'
                          ? `yes, this is #${w.rank} of ${w.total} for you. Worth the worry, and it is in your plan.`
                          : w.verdict === 'mid'
                            ? `real, but only #${w.rank} of ${w.total} for you — behind more likely things.`
                            : `lower than most people assume — #${w.rank} of ${w.total}. Your plan focuses elsewhere first.`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Action plan */}
        <section className="pb-5 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">Your plan</h2>
            <p className="font-data text-[13px] text-smoke">
              {completed} of {plan.actions.length} done
            </p>
          </div>

          {jumpTargets.length > 0 && (
            <div className="no-print mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-data text-[10.5px] font-semibold uppercase tracking-[0.16em] text-smoke">
                Jump to
              </span>
              {jumpTargets.map((a) => (
                <button
                  key={a.id}
                  onClick={() => scrollToAction(a.id)}
                  title={a.title}
                  className={`rounded-full px-3 py-1 font-data text-xs font-semibold transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${BADGE_META[a.badges[0]].cls}`}
                >
                  {BADGE_META[a.badges[0]].label} ↓
                </button>
              ))}
            </div>
          )}

          {MILESTONES.map((m) => {
            const actions = plan.actions.filter((a) => a.milestone === m.id)
            if (actions.length === 0) return null
            const bucketDone = actions.filter((a) => !!done[a.id]).length
            return (
              <div key={m.id}>
                <div className="mb-3 mt-8 flex items-center gap-3 font-data text-[10.5px] font-semibold uppercase tracking-[0.16em] text-smoke">
                  {m.label}
                  <span className="tracking-[0.08em] text-lantern-700">
                    {bucketDone} of {actions.length}
                  </span>
                  <i className="block h-px flex-1 bg-ink/10" />
                </div>
                <p className="-mt-1 mb-3 hidden text-xs text-smoke sm:block">{m.blurb}</p>
                <div className="space-y-2">
                  {actions.map((rec) => (
                    <RecommendationCard
                      key={rec.id}
                      rec={rec}
                      done={!!done[rec.id]}
                      subProgress={subtaskProgress(rec, done)}
                      onToggle={() => setDone((d) => setActionDone(rec, d, !done[rec.id]))}
                      onOpen={() => navigate(`/action/${rec.id}`, { state: { answers } })}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </section>

        {/* Footer actions */}
        <section className="no-print mt-10 rounded-3xl bg-white p-8 text-center ring-1 ring-ink/10">
          <h2 className="text-lg font-bold">That's the whole list.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            A plan you finish beats a perfect one you abandon. Save it so it doesn't live only in
            this tab, and re-run the assessment when facts change: new holdings, going public,
            travel plans, or a new scare in the news.
          </p>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-stone-400">
            A note on the score: the 1000 points measure how much of your own plan you have
            finished, not how safe you are in absolute terms. Two people who both reach 1000 will
            have done very different amounts of work.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={() => exportReport(plan, done)}>Save plan as file</Button>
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
            Your answers live only in this browser's local storage. "Start over" deletes them.
          </p>
        </section>
      </main>
    </div>
  )
}
