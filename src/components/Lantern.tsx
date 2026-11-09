import { useEffect, useId, useRef } from 'react'
import { burstFrom, clamp, prefersReducedMotion } from '../lib/motion'
import '../styles/lantern.css'

const LANTERN_STAGES: readonly { min: number; name: string; sub: string }[] = [
  { min: 0, name: 'Unlit', sub: 'Every risk is still in the dark.' },
  { min: 0.01, name: 'Ember', sub: 'A first spark. Keep going.' },
  { min: 0.25, name: 'Flickering', sub: 'The flame has caught.' },
  { min: 0.5, name: 'Glowing', sub: 'You can see the biggest risks now.' },
  { min: 0.8, name: 'Radiant', sub: 'Almost nothing hides from you.' },
  { min: 1, name: 'Fully lit', sub: 'Every task done. Nothing left in the dark.' },
]

function lanternStage(lit: number) {
  return [...LANTERN_STAGES].reverse().find((s) => lit >= s.min) ?? LANTERN_STAGES[0]
}

/** The logo lantern, scaled up. It lights in step with points earned: the
 *  glass fills, the flame grows, the halo widens. Finishing a task sends a
 *  spark from wherever you just clicked into the flame. */
export function Lantern({ earned, max }: { earned: number; max: number }) {
  const gid = useId().replace(/:/g, '')
  const lit = max > 0 ? clamp(earned / max) : 0
  const stage = lanternStage(lit)
  const wrapRef = useRef<HTMLDivElement>(null)
  const prev = useRef(earned)

  useEffect(() => {
    const before = prev.current
    prev.current = earned
    if (earned <= before || prefersReducedMotion()) return
    const wrap = wrapRef.current
    if (!wrap) return
    const to = wrap.getBoundingClientRect()
    const tx = to.left + to.width / 2
    const ty = to.top + to.height * 0.58
    const src = document.activeElement
    const from = src && src !== document.body ? src.getBoundingClientRect() : null
    const flare = () => burstFrom(wrap, 10, 70)
    if (!from || !wrap.animate) {
      flare()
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
        { transform: `translate(${(sx + tx) / 2 + 40}px,${(sy + ty) / 2 - 30}px) scale(1.2)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${tx}px,${ty}px) scale(0.2)`, opacity: 0 },
      ],
      { duration: 700, easing: 'cubic-bezier(.4,.1,.3,1)' },
    )
    anim.onfinish = () => {
      el.remove()
      flare()
    }
    return () => {
      anim.cancel()
      el.remove()
    }
  }, [earned])

  return (
    <div
      className={`night-panel lantern-panel no-print${lit >= 1 ? ' full' : ''}`}
      style={{ ['--lit' as string]: lit }}
    >
      <p className="lantern-eyebrow font-data text-[11px] font-semibold uppercase tracking-[0.18em]">
        Your lantern
      </p>
      <div ref={wrapRef} className="lantern-wrap">
        <div className="lantern-halo" aria-hidden="true" />
        <svg className="lantern-svg" viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={`${gid}-ig`} cx="50%" cy="70%" r="75%">
              <stop offset="0" stopColor="#fff6cf" />
              <stop offset="0.35" stopColor="#ffd978" />
              <stop offset="0.75" stopColor="#f7a21b" />
              <stop offset="1" stopColor="#d97706" />
            </radialGradient>
            <linearGradient id={`${gid}-top`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7c3a05" stopOpacity="0.55" />
              <stop offset="0.45" stopColor="#7c3a05" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${gid}-hl`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="l-handle" d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" strokeWidth="4" strokeLinecap="round" />
          <rect className="l-metal" x="16" y="15" width="32" height="7" rx="3.5" />
          <path className="l-glass" d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" />
          <path className="l-inner" fill={`url(#${gid}-ig)`} d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" />
          <path className="l-inner" fill={`url(#${gid}-top)`} d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" />
          <path className="l-inner" fill={`url(#${gid}-hl)`} d="M23 28.5l-1.6 15c-.1 1 .3 1.8 1 2l.6-16.6z" />
          <path className="l-edge" fill="none" strokeWidth="2.5" d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" />
          <circle className="l-ember" cx="32" cy="45.5" r="1.6" fill="#ff7a2f" />
          <g className="l-flame">
            <g className="l-flick">
              <path d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z" fill="#fb923c" />
            </g>
            <g className="l-flick i">
              <path d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z" fill="#fde047" />
            </g>
          </g>
          <rect className="l-metal" x="18" y="52.5" width="28" height="6" rx="3" />
        </svg>
        <div className="lantern-pool" aria-hidden="true" />
      </div>
      <h2 className="lantern-stage">{stage.name}</h2>
      <p className="lantern-sub" aria-live="polite">
        {stage.sub}
      </p>
      <p className="lantern-score font-data">
        <b>{earned}</b> / {max} points
      </p>
    </div>
  )
}
