import { useCallback, useEffect, useRef, useState } from 'react'
import { burst, prefersReducedMotion } from './motion'

const SPARK_MS = 400

const inView = (r: DOMRect) =>
  r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth

/** The lantern the user can actually see right now. */
function visibleLantern(): DOMRect | null {
  for (const el of document.querySelectorAll('[data-lantern-mark]')) {
    const r = el.getBoundingClientRect()
    if (inView(r)) return r
  }
  return null
}

/** The amount of light the lanterns should show.
 *
 *  When progress goes up, one spark flies from where the user just ticked
 *  (set with the returned `sparkFrom`) into the lantern they can see, and the light changes when it
 *  lands, with one small burst. Without a spark (reduced motion, nothing
 *  ticked, no lantern on screen) and whenever progress goes down, the light
 *  follows at once. Lives in one place so several lanterns on screen never
 *  fire several sparks. */
export function useLanternLit(
  glow: number,
  max: number,
): [number, (from: { x: number; y: number } | null) => void] {
  const [shown, setShown] = useState(glow)
  const origin = useRef<{ x: number; y: number } | null>(null)
  const sparkFrom = useCallback((from: { x: number; y: number } | null) => {
    origin.current = from
  }, [])
  const latest = useRef(glow)
  const prev = useRef(glow)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    const before = prev.current
    prev.current = glow
    latest.current = glow
    if (glow === before) return
    const from = origin.current
    origin.current = null
    const target = glow > before && from && !prefersReducedMotion() ? visibleLantern() : null
    if (!target || !from || !document.body.animate) {
      // Nothing to fly: show the new light on the next frame.
      const raf = requestAnimationFrame(() => setShown(glow))
      return () => cancelAnimationFrame(raf)
    }
    const tx = target.left + target.width / 2
    const ty = target.top + target.height * 0.58
    const el = document.createElement('i')
    el.className = 'lantern-spark'
    el.setAttribute('aria-hidden', 'true')
    document.body.appendChild(el)
    const anim = el.animate(
      [
        { transform: `translate(${from.x}px,${from.y}px) scale(1)`, opacity: 1 },
        {
          transform: `translate(${(from.x + tx) / 2}px,${Math.min(from.y, ty) - 40}px) scale(1.1)`,
          opacity: 1,
          offset: 0.5,
        },
        { transform: `translate(${tx}px,${ty}px) scale(0.4)`, opacity: 0.6 },
      ],
      { duration: SPARK_MS, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    )
    // No cleanup on purpose: a spark already in flight still lands when the
    // next change arrives, and shows whatever the progress is by then.
    anim.onfinish = () => {
      el.remove()
      if (!mounted.current) return
      setShown(latest.current)
      burst(tx, ty, 8, 60)
    }
    anim.oncancel = () => {
      el.remove()
      if (!mounted.current) return
      setShown(latest.current)
    }
  }, [glow, max])

  return [shown, sparkFrom]
}
