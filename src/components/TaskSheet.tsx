import { useEffect, useId, useRef, useState } from 'react'
import { unmetRequires } from '../lib/engine'
import { milestoneLabel } from '../lib/milestones'
import { isActionDone } from '../lib/progress'
import type { PlannedAction } from '../lib/types'
import { useDialog } from '../lib/useDialog'
import { useMediaQuery } from '../lib/useMediaQuery'
import { Icon } from './Icon'
import { Check, TaskDetail } from './TaskDetail'
import { useT } from '../i18n'
import '../styles/sheet.css'

/** From this width the task opens beside the plan instead of over it. Keep in
 *  step with the media query in sheet.css. */
export const PANEL_QUERY = '(min-width: 1024px)'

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
  /** Where focus goes when the task closes (its row, if it is still there). */
  returnFocus?: () => HTMLElement | null
}

/** Task detail. On wide screens a side panel that leaves the plan usable; on
 *  narrow ones a modal bottom sheet that can be dragged down to close. */
export function TaskSheet({
  action,
  actions,
  done,
  onClose,
  onSetSubtask,
  onSetDone,
  onOpenOther,
  returnFocus,
}: TaskSheetProps) {
  const { t } = useT()
  const open = action !== null
  const wide = useMediaQuery(PANEL_QUERY)
  // Keep rendering the last task while the sheet slides away.
  const [shown, setShown] = useState<PlannedAction | null>(action)
  if (action && action !== shown) setShown(action)
  const a = action ?? shown

  const sheetRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useDialog(sheetRef, open, onClose, { modal: !wide, returnFocus })

  const id = action?.id
  // A newly opened task starts at its top, with focus on the panel so a
  // keyboard or screen-reader user lands in it.
  useEffect(() => {
    if (!id) return
    if (bodyRef.current) bodyRef.current.scrollTop = 0
    sheetRef.current?.focus({ preventScroll: true })
  }, [id])

  // Drag to close. The finger position is written straight to the element's
  // transform, so no React render happens per move. Only the pointer that
  // started the drag counts; a second finger is ignored.
  const drag = useRef<{ id: number; y0: number; y: number; last: number; t: number; v: number; h: number } | null>(
    null,
  )
  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const sheet = sheetRef.current
    if (wide || drag.current || !sheet || (e.target as HTMLElement).closest('button')) return
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* synthetic or already released pointer */
    }
    drag.current = {
      id: e.pointerId,
      y0: e.clientY,
      y: 0,
      last: e.clientY,
      t: performance.now(),
      v: 0,
      h: sheet.offsetHeight || 600,
    }
    sheet.style.transition = 'none'
    if (backdropRef.current) backdropRef.current.style.transition = 'none'
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    const now = performance.now()
    d.v = 0.8 * d.v + 0.2 * ((e.clientY - d.last) / Math.max(1, now - d.t))
    d.last = e.clientY
    d.t = now
    d.y = Math.max(0, e.clientY - d.y0)
    if (sheetRef.current) sheetRef.current.style.transform = `translateY(${d.y}px)`
    if (backdropRef.current) backdropRef.current.style.opacity = String(Math.max(0, 1 - d.y / d.h))
  }
  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    drag.current = null
    // Hand back to the stylesheet: the element animates from where the finger
    // left it to open or closed.
    const closing = d.y + d.v * 200 > d.h * 0.4
    const sheet = sheetRef.current
    if (sheet) {
      sheet.style.transition = ''
      // When closing, stay where the finger left it until the closed state
      // is applied (see the effect below), so it never starts back upward.
      if (!closing) sheet.style.transform = ''
    }
    if (backdropRef.current) {
      backdropRef.current.style.transition = ''
      if (!closing) backdropRef.current.style.opacity = ''
    }
    if (closing) onClose()
  }
  useEffect(() => {
    if (sheetRef.current) sheetRef.current.style.transform = ''
    if (backdropRef.current) backdropRef.current.style.opacity = ''
  }, [open])

  const complete = a ? isActionDone(a, done) : false
  // Next unfinished task to step into, preferring the same milestone bucket.
  const nextOpen = (() => {
    if (!a) return null
    const others = actions.filter((x) => x.id !== a.id && !isActionDone(x, done))
    if (others.length === 0) return null
    const idx = actions.findIndex((x) => x.id === a.id)
    return (
      others.find((x) => x.milestone === a.milestone && actions.indexOf(x) > idx) ??
      others.find((x) => x.milestone === a.milestone) ??
      others.find((x) => actions.indexOf(x) > idx) ??
      others[0]
    )
  })()

  return (
    <>
      <div
        ref={backdropRef}
        className={`task-backdrop no-print${open ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        role={wide ? 'complementary' : 'dialog'}
        aria-modal={wide ? undefined : true}
        aria-label={wide ? t('sheet.label') : undefined}
        aria-labelledby={wide ? undefined : titleId}
        aria-hidden={open ? undefined : true}
        inert={!open}
        tabIndex={-1}
        className={`task-sheet no-print${open ? ' is-open' : ''}`}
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
            <span className="text-meta font-semibold text-muted">{a ? milestoneLabel(a.milestone) : ''}</span>
            <button type="button" onClick={onClose} aria-label={t('sheet.close')} className="icon-btn -mr-2">
              <Icon name="x" />
            </button>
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
        {a && (
          <div className="task-sheet-foot">
            {/* A toggle with one stable label: pressed means the task is done. */}
            <button
              type="button"
              aria-pressed={complete}
              onClick={() => onSetDone(a, !complete)}
              className="btn btn-secondary done-toggle"
            >
              <Check checked={complete} />
              {t('task.done')}
            </button>
            {nextOpen && (
              <button
                type="button"
                onClick={() => onOpenOther(nextOpen.id)}
                className={`btn ml-auto ${complete ? 'btn-accent' : 'btn-ghost'}`}
              >
                {t('task.next')}
                <Icon name="arrowRight" className="icon-sm" />
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
