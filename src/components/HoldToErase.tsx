import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { burstFrom, clamp, prefersReducedMotion, toast } from '../lib/motion'
import '../styles/dial.css'

const HOLD_MS = 1400

/** Press and hold (pointer, Space or Enter) to confirm a destructive action.
 *  A quick tap does nothing, so no confirm dialog is needed. */
export function HoldToErase({
  onConfirm,
  label = 'Hold to erase everything',
  className = '',
  holdMs = HOLD_MS,
}: {
  onConfirm: () => void
  label?: string
  className?: string
  holdMs?: number
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const hintId = useId()
  const [progress, setProgress] = useState(0)
  const [erased, setErased] = useState(false)
  const holding = useRef(false)
  const [isHolding, setIsHolding] = useState(false)
  const tickRef = useRef<(now: number) => void>(() => {})
  const p = useRef(0)
  const raf = useRef(0)
  const t0 = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const done = useRef(false)

  const set = useCallback((v: number) => {
    p.current = v
    setProgress(v)
  }, [])

  const finish = useCallback(() => {
    done.current = true
    holding.current = false
    setIsHolding(false)
    setErased(true)
    burstFrom(ref.current, 30, 140)
    toast('Erased from this browser')
    timer.current = setTimeout(() => onConfirm(), prefersReducedMotion() ? 100 : 900)
  }, [onConfirm])

  useEffect(() => {
    tickRef.current = (now: number) => {
      if (holding.current) {
        set(clamp((now - t0.current) / holdMs))
        if (p.current >= 1) return finish()
      } else {
        set(Math.max(0, p.current - 0.05))
        if (p.current <= 0) return
      }
      raf.current = requestAnimationFrame(tickRef.current)
    }
  }, [finish, holdMs, set])
  const tick = (now: number) => tickRef.current(now)

  const start = () => {
    if (done.current) return
    holding.current = true
    setIsHolding(true)
    t0.current = performance.now() - p.current * holdMs
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(tick)
  }
  const stop = () => {
    if (!holding.current) return
    holding.current = false
    setIsHolding(false)
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(tick)
  }

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current)
      clearTimeout(timer.current)
    },
    [],
  )

  const text = erased
    ? 'Erased'
    : progress > 0.02
      ? progress > 0.7
        ? 'Almost gone…'
        : 'Keep holding…'
      : label

  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-describedby={hintId}
        className={`hold no-print ${progress > 0.45 ? 'hot' : ''} ${isHolding && progress > 0.6 ? 'shake' : ''} ${className}`}
        style={{ '--p': progress } as React.CSSProperties}
        onPointerDown={(e) => {
          e.preventDefault()
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            /* synthetic pointers can't be captured */
          }
          start()
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={stop}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
            e.preventDefault()
            start()
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') stop()
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span>{text}</span>
      </button>
      <span id={hintId} className="sr-only">
        Hold for a moment to erase your answers and progress from this browser. This cannot be
        undone.
      </span>
    </>
  )
}
