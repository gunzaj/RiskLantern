import { useEffect, useRef, useState } from 'react'
import '../styles/motion.css'

/** True when the user asked the OS (or the app) for less motion. Read at call
 *  time, not module load, so toggling the setting takes effect immediately. */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/** setTimeout that collapses to ~nothing under reduced motion. */
export const wait = (ms: number) =>
  new Promise<void>((r) => setTimeout(r, prefersReducedMotion() ? Math.min(ms, 60) : ms))

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))

const PARTICLE_COLORS = ['#ffb627', '#ffc954', '#fde047', '#fb923c', '#8cc49c', '#fff3d1']

function fxLayer(): HTMLElement {
  let fx = document.getElementById('fx')
  if (!fx) {
    fx = document.createElement('div')
    fx.id = 'fx'
    fx.setAttribute('aria-hidden', 'true')
    document.body.appendChild(fx)
  }
  return fx
}

/** Small ember burst at viewport coordinates. No-op under reduced motion. */
export function burst(x: number, y: number, n = 16, spread = 90): void {
  if (prefersReducedMotion() || typeof document === 'undefined') return
  const fx = fxLayer()
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i')
    const s = 4 + Math.random() * 5
    d.className = 'particle'
    d.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s * (Math.random() > 0.6 ? 2 : 1)}px;background:${PARTICLE_COLORS[i % PARTICLE_COLORS.length]}`
    fx.appendChild(d)
    const a = Math.random() * Math.PI * 2
    const dist = spread * (0.4 + Math.random() * 0.8)
    const dx = Math.cos(a) * dist
    const dy = Math.sin(a) * dist + spread * 0.5
    const anim = d.animate?.(
      [
        { transform: 'translate(-50%,-50%) scale(1) rotate(0)', opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 800 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.3,1)' },
    )
    if (anim) anim.onfinish = () => d.remove()
    else d.remove()
  }
}

export function burstFrom(el: Element | null, n?: number, spread?: number): void {
  if (!el) return
  const r = el.getBoundingClientRect()
  burst(r.left + r.width / 2, r.top + r.height / 2, n, spread)
}

/** Polite one-line toast, bottom centre. Lives outside React so any handler can use it. */
let toastTimer: ReturnType<typeof setTimeout> | undefined
export function toast(message: string): void {
  if (typeof document === 'undefined') return
  let t = document.getElementById('toast')
  if (!t) {
    t = document.createElement('div')
    t.id = 'toast'
    t.className = 'toast'
    t.setAttribute('role', 'status')
    t.setAttribute('aria-live', 'polite')
    document.body.appendChild(t)
  }
  t.textContent = message
  // Force a reflow so the transition replays on rapid repeats.
  void t.offsetWidth
  t.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => t?.classList.remove('show'), 2200)
}

/** Eased count-up. Jumps straight to the target under reduced motion. */
export function useCountUp(target: number, ms = 600): number {
  const [value, setValue] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    const from = current.current
    if (from === target) return
    const dur = prefersReducedMotion() ? 1 : ms
    let raf = 0
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)))
      current.current = v
      setValue(v)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return value
}

/** Drives the page-wide --lit glow variable (0..1). Reset on unmount. */
export function useLit(value: number): void {
  useEffect(() => {
    document.documentElement.style.setProperty('--lit', String(clamp(value)))
    return () => {
      document.documentElement.style.removeProperty('--lit')
    }
  }, [value])
}
