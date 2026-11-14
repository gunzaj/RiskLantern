import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { unmetRequires } from '../lib/engine'
import { milestoneLabel } from '../lib/milestones'
import { isActionDone, subtaskProgress } from '../lib/progress'
import type { PlannedAction } from '../lib/types'
import { TaskDetail } from './TaskDetail'
import { useT } from '../i18n'
import '../styles/sheet.css'

export interface TaskSheetProps {
  /** The task to show; null closes the sheet. */
  action: PlannedAction | null
  /** The whole plan, used to work out which task this one builds on. */
  actions: PlannedAction[]
  done: Record<string, boolean>
  onClose: () => void
  onSetSubtask: (action: PlannedAction, index: number, value: boolean) => void
  onSetDone: (action: PlannedAction, value: boolean) => void
  /** Open another task (the one this builds on). */
  onOpenOther: (id: string) => void
}

const FOCUSABLE =
  'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"]), input, select, textarea'

export function TaskSheet({
  action,
  actions,
  done,
  onClose,
  onSetSubtask,
  onSetDone,
  onOpenOther,
}: TaskSheetProps) {
  const { t } = useT()
  const open = action !== null
  // Keep rendering the last task while the sheet slides away.
  const [shown, setShown] = useState<PlannedAction | null>(action)
  const [dragY, setDragY] = useState(0)
  const [sheetH, setSheetH] = useState(600)
  if (action && action.id !== shown?.id) {
    setShown(action)
    setDragY(0)
  } else if (action && action !== shown) setShown(action)
  const a = action ?? shown

  const sheetRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ y0: number; s0: number; last: number; t: number; v: number } | null>(null)
  const dragYRef = useRef(0)

  const id = action?.id
  // Reset scroll and position when a different task opens.
  useEffect(() => {
    if (!id) return
    if (bodyRef.current) bodyRef.current.scrollTop = 0
    dragYRef.current = 0
  }, [id])

  // The parent passes a fresh onClose on every render. Reading it through a
  // ref keeps the effect below tied to open/close only; otherwise each tick of
  // a subtask re-ran it and pulled focus back to the dialog.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Focus in, focus back out, lock page scroll, Esc to close.
  useEffect(() => {
    if (!open) return
    openerRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    sheetRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
      } else if (e.key === 'Tab' && sheetRef.current) {
        const els = [...sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
          (el) => el.offsetParent !== null,
        )
        if (els.length === 0) return
        const first = els[0]
        const last = els[els.length - 1]
        const active = document.activeElement
        if (e.shiftKey && (active === first || active === sheetRef.current)) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && active === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      openerRef.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  const setY = useCallback((y: number) => {
    dragYRef.current = y
    setDragY(y)
  }, [])

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('button')) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* synthetic or already released pointer */
    }
    setDragging(true)
    setSheetH(sheetRef.current?.offsetHeight ?? 600)
    drag.current = { y0: e.clientY, s0: dragYRef.current, last: e.clientY, t: performance.now(), v: 0 }
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d) return
    const now = performance.now()
    const dt = Math.max(1, now - d.t)
    d.v = 0.8 * d.v + 0.2 * ((e.clientY - d.last) / dt)
    d.last = e.clientY
    d.t = now
    let y = d.s0 + (e.clientY - d.y0)
    if (y < 0) y *= 0.22
    setY(y)
  }
  function endDrag() {
    const d = drag.current
    if (!d) return
    drag.current = null
    setDragging(false)
    const H = sheetRef.current?.offsetHeight ?? 600
    const proj = dragYRef.current + d.v * 220
    const mid = Math.max(0, H - Math.min(H, 600))
    const snaps = [0, mid, H + 24]
    const best = snaps.reduce((s, c) => (Math.abs(c - proj) < Math.abs(s - proj) ? c : s), snaps[0])
    if (best === snaps[2]) {
      onClose()
      setY(0)
    } else setY(best)
  }

  const complete = a ? isActionDone(a, done) : false
  const { completed, total } = a ? subtaskProgress(a, done) : { completed: 0, total: 0 }
  const pct = total > 0 ? (completed / total) * 100 : complete ? 100 : 0
  const backdropOpacity = open ? Math.max(0, Math.min(1, 1 - (Math.max(0, dragY) / sheetH) * 1.1)) : 0

  return (
    <>
      <div
        className={`task-backdrop no-print ${open ? 'is-open' : ''}`}
        style={{ opacity: backdropOpacity }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={open ? undefined : true}
        tabIndex={-1}
        className={`task-sheet ${open ? 'is-open' : ''} ${dragging ? 'is-dragging' : ''}`}
        style={open ? ({ '--sy': `${dragY}px` } as React.CSSProperties) : undefined}
      >
        <div
          className="task-sheet-head"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="task-grabber" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <span className="font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-lantern-700">
              {a ? milestoneLabel(a.milestone) : ''}
            </span>
            <span className="inline-flex items-center gap-1">
              {a && (
                <button
                  onClick={() => onSetDone(a, !complete)}
                  className={`inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lantern-500 ${
                    complete
                      ? 'border border-stone-300/70 bg-surface text-ink hover:border-stone-500'
                      : 'border border-transparent bg-ink text-paper hover:bg-ink/90'
                  }`}
                >
                  {complete ? t('sheet.doneUndo') : t('sheet.markDone')}
                </button>
              )}
              <button
                onClick={onClose}
                aria-label={t('sheet.close')}
                className="-mr-3 grid h-11 w-11 place-items-center rounded-full text-xl text-muted transition-colors hover:bg-stone-100 hover:text-ink focus-visible:outline-2 focus-visible:outline-lantern-500"
              >
                ✕
              </button>
            </span>
          </div>
          <div
            className="mt-2.5 h-[3px] overflow-hidden rounded-[3px] bg-stone-200"
            role="progressbar"
            aria-valuenow={Math.round(pct)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t('sheet.progress')}
          >
            <div
              className={`task-progress-bar h-full rounded-[3px] ${complete ? 'bg-sage-500' : 'bg-lantern-400'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div ref={bodyRef} className="task-sheet-body">
          {a && (
            <TaskDetail
              key={a.id}
              action={a}
              done={done}
              blockers={unmetRequires(a, actions, done)}
              onSetSubtask={(i, v) => onSetSubtask(a, i, v)}
              onOpenOther={onOpenOther}
              headingId={titleId}
              headingLevel={2}
            />
          )}
        </div>
      </div>
    </>
  )
}
