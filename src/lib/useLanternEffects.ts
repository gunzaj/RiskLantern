import { useEffect, useRef } from 'react'
import { burst, prefersReducedMotion } from './motion'
import { litShare, stageIndex } from './lantern'

const inView = (r: DOMRect) =>
  r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth

/** The lantern the user can actually see right now: the side one on wide
 *  screens, the rail one once they have scrolled past the hero, else the hero. */
function visibleLantern(): DOMRect | null {
  for (const el of document.querySelectorAll('[data-lantern-mark]')) {
    const r = el.getBoundingClientRect()
    if (inView(r)) return r
  }
  return null
}

/** One spark from where the user just clicked into the flame whenever points
 *  go up, and a bigger burst when a new stage is reached. Lives in one place so
 *  three lanterns on screen never fire three sparks. */
export function useLanternEffects(earned: number, max: number): void {
  const prev = useRef(earned)
  useEffect(() => {
    const before = prev.current
    prev.current = earned
    if (earned <= before || prefersReducedMotion()) return
    const target = visibleLantern()
    if (!target) return
    const tx = target.left + target.width / 2
    const ty = target.top + target.height * 0.58
    const leveled = stageIndex(litShare(earned, max)) > stageIndex(litShare(before, max))
    const src = document.activeElement
    const from = src && src !== document.body ? src.getBoundingClientRect() : null
    const finish = () => {
      burst(tx, ty, leveled ? 26 : 8, leveled ? 150 : 60)
      if (leveled) {
        document.querySelectorAll('[data-lantern-halo]').forEach((h) => {
          h.classList.remove('pulse')
          void (h as HTMLElement).offsetWidth
          h.classList.add('pulse')
        })
      }
    }
    if (!from || !document.body.animate) {
      finish()
      return
    }
    const sx = from.left + from.width / 2
    const sy = from.top + from.height / 2
    const el = document.createElement('i')
    el.className = 'lantern-spark'
    el.setAttribute('aria-hidden', 'true')
    document.body.appendChild(el)
    const anim = el.animate(
      [
        { transform: `translate(${sx}px,${sy}px) scale(1)`, opacity: 1 },
        {
          transform: `translate(${(sx + tx) / 2}px,${Math.min(sy, ty) - 50}px) scale(1.2)`,
          opacity: 1,
          offset: 0.5,
        },
        { transform: `translate(${tx}px,${ty}px) scale(.2)`, opacity: 0 },
      ],
      { duration: 750, easing: 'cubic-bezier(.4,.1,.3,1)' },
    )
    // No cleanup on purpose: a spark already in flight should still land and
    // burst when the next points arrive, and it removes itself either way.
    anim.onfinish = () => {
      el.remove()
      finish()
    }
    anim.oncancel = () => el.remove()
  }, [earned, max])
}
