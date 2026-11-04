import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { buildPlan, unmetRequires } from '../lib/engine'
import { usePageTitle } from '../lib/usePageTitle'
import { milestoneLabel } from '../lib/milestones'
import { isActionDone, setActionDone, setSubtaskDone, subtaskProgress } from '../lib/progress'
import * as store from '../lib/storage'
import type { Answers } from '../lib/types'
import { Button, Logo } from '../components/ui'
import { TaskDetail } from '../components/TaskDetail'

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
  const { total } = subtaskProgress(action, done)
  const blockers = unmetRequires(action, plan.actions, done)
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

        <p className="mb-2 font-data text-[11px] font-semibold uppercase tracking-[0.18em] text-lantern-700">
          {milestoneLabel(action.milestone)}
        </p>

        <TaskDetail
          action={action}
          done={done}
          blockers={blockers}
          headingLevel={1}
          onSetSubtask={(i, v) => persist(setSubtaskDone(action, done, i, v))}
          onOpenOther={(oid) => navigate(`/action/${oid}`, { state: navStateFor })}
        />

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
