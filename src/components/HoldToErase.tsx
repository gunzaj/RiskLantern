import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { clamp } from '../lib/motion'
import { useT } from '../i18n'
import { ConfirmDialog } from './ConfirmDialog'
import '../styles/dial.css'

const HOLD_MS = 1400
/** A press shorter than this is a tap: it asks instead of erasing. */
const TAP_MS = 350

/** Erase with two ways in, so nobody needs to hold a button:
 *  - press and hold (pointer, Space or Enter) erases when the bar fills;
 *  - a plain tap or click, which is also what voice control, switch control
 *    and screen readers send, opens a confirm dialog.
 *  Either way the caller offers Undo afterwards. */
export function HoldToErase({
  onConfirm,
  className = '',
  holdMs = HOLD_MS,
}: {
  onConfirm: () => void
  className?: string
  holdMs?: number
}) {
  const { t } = useT()
  const hintId = useId()
  const [progress, setProgress] = useState(0)
  const [asking, setAsking] = useState(false)
  const holding = useRef(false)
  const tickRef = useRef<(now: number) => void>(() => {})
  const p = useRef(0)
  const raf = useRef(0)
  const t0 = useRef(0)
  const pressedAt = useRef(0)
  /** True while a hold was started by pointer or key, so the click that the
   *  browser sends afterwards is not counted a second time. */
  const handled = useRef(false)

  const set = useCallback((v: number) => {
    p.current = v
    setProgress(v)
  }, [])

  const finish = useCallback(() => {
    holding.current = false
    set(0)
    onConfirm()
  }, [onConfirm, set])

  useEffect(() => {
    tickRef.current = (now: number) => {
      if (holding.current) {
        set(clamp((now - t0.current) / holdMs))
        if (p.current >= 1) return finish()
      } else {
        set(Math.max(0, p.current - 0.08))
        if (p.current <= 0) return
      }
      raf.current = requestAnimationFrame(tickRef.current)
    }
  }, [finish, holdMs, set])
  const tick = (now: number) => tickRef.current(now)

  const start = () => {
    if (asking) return
    handled.current = true
    holding.current = true
    pressedAt.current = performance.now()
    t0.current = performance.now() - p.current * holdMs
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(tick)
  }
  const stop = (ask: boolean) => {
    if (!holding.current) return
    holding.current = false
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(tick)
    if (ask && performance.now() - pressedAt.current < TAP_MS) setAsking(true)
  }

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const labels = [t('erase.label'), t('erase.keep'), t('erase.almost')]
  const current = progress > 0.02 ? (progress > 0.7 ? 2 : 1) : 0

  return (
    <>
      <button
        type="button"
        aria-describedby={hintId}
        aria-label={t('erase.label')}
        className={`hold no-print ${progress > 0.45 ? 'hot' : ''} ${className}`}
        style={{ '--p': progress } as React.CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            /* synthetic pointers can't be captured */
          }
          start()
        }}
        onPointerUp={() => stop(true)}
        onPointerCancel={() => stop(false)}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault()
            start()
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault()
            stop(true)
            handled.current = false
          }
        }}
        onBlur={() => {
          stop(false)
          handled.current = false
        }}
        onClick={() => {
          // Pointer and key presses were already handled above. What is left
          // is a click with no press before it: assistive technology.
          if (handled.current) {
            handled.current = false
            return
          }
          setAsking(true)
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {labels.map((label, i) => (
          <span key={i} aria-hidden={i !== current}>
            {label}
          </span>
        ))}
      </button>
      <span id={hintId} className="visually-hidden">
        {t('erase.hint')}
      </span>
      <ConfirmDialog
        open={asking}
        title={t('erase.confirm.title')}
        text={t('erase.confirm.text')}
        confirmLabel={t('erase.label')}
        cancelLabel={t('erase.confirm.no')}
        onCancel={() => setAsking(false)}
        onConfirm={() => {
          setAsking(false)
          finish()
        }}
      />
    </>
  )
}
