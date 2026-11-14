import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { clamp, prefersReducedMotion } from '../lib/motion'
import { useT } from '../i18n'
import '../styles/dial.css'

const ARC = Math.PI * 90

function pos(t: number): [number, number] {
  const th = Math.PI * (1 - t)
  return [120 + 90 * Math.cos(th), 124 - 90 * Math.sin(th)]
}

const TICKS = [
  { x: 30, y: 124, ly: 148 },
  { x: 120, y: 34, ly: 16 },
  { x: 210, y: 124, ly: 148 },
]

/** Three-step risk scale as a draggable dial. It opens on the computed tier;
 *  dragging only explores what the other levels mean and never changes the plan. */
export function RiskDial({
  tier,
  levels,
  summaries,
}: {
  tier: 0 | 1 | 2
  levels: readonly string[]
  summaries: readonly [string, string, string]
}) {
  const { t: tr } = useT()
  const gid = useId().replace(/:/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const [t, setT] = useState(tier / 2)
  const [dragging, setDragging] = useState(false)
  const [bump, setBump] = useState(0)
  const tRef = useRef(tier / 2)
  const raf = useRef(0)
  const lastLevel = useRef<number>(tier)
  const level = Math.round(t * 2)

  const draw = useCallback((v: number) => {
    tRef.current = v
    setT(v)
    const l = Math.round(v * 2)
    if (l !== lastLevel.current) {
      lastLevel.current = l
      setBump((b) => b + 1)
      navigator.vibrate?.(8)
    }
  }, [])

  const dialTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(raf.current)
      if (prefersReducedMotion()) return draw(target)
      const from = tRef.current
      const t0 = performance.now()
      const dur = 520
      const c1 = 1.9
      const c3 = c1 + 1
      const step = (now: number) => {
        const p = clamp((now - t0) / dur)
        const e = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2)
        draw(from + (target - from) * e)
        if (p < 1) raf.current = requestAnimationFrame(step)
        else draw(target)
      }
      raf.current = requestAnimationFrame(step)
    },
    [draw],
  )

  // Follow the computed tier if the plan is rebuilt with different answers.
  const seenTier = useRef(tier)
  useEffect(() => {
    if (seenTier.current === tier) return
    seenTier.current = tier
    const id = requestAnimationFrame(() => dialTo(tier / 2))
    return () => cancelAnimationFrame(id)
  }, [tier, dialTo])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const tFrom = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) * 240) / r.width
    const y = ((e.clientY - r.top) * 160) / r.height
    const dx = x - 120
    const dy = 124 - y
    const th = dy < 0 ? (dx < 0 ? Math.PI : 0) : Math.atan2(dy, dx)
    return clamp(1 - th / Math.PI)
  }

  const [kx, ky] = pos(t)
  const name = levels[level]
  const mine = level === tier

  return (
    <div className="night-panel dial-panel">
      <p className="dial-eyebrow font-data text-[11px] font-semibold uppercase tracking-[0.18em]">
        {tr('dial.eyebrow')}
      </p>
      <div className="dial-wrap">
        <svg
          ref={svgRef}
          viewBox="0 0 240 160"
          className={`dial-svg${dragging ? ' drag' : ''}`}
          role="slider"
          tabIndex={0}
          aria-label={tr('dial.label')}
          aria-valuemin={0}
          aria-valuemax={2}
          aria-valuenow={level}
          aria-valuetext={tr('dial.valueText', { name, n: level + 1 })}
          onPointerDown={(e) => {
            setDragging(true)
            try {
              e.currentTarget.setPointerCapture(e.pointerId)
            } catch {
              /* synthetic pointers can't be captured */
            }
            cancelAnimationFrame(raf.current)
            draw(tFrom(e))
          }}
          onPointerMove={(e) => {
            if (dragging) draw(tFrom(e))
          }}
          onPointerUp={() => {
            if (!dragging) return
            setDragging(false)
            dialTo(Math.round(tRef.current * 2) / 2)
          }}
          onPointerCancel={() => {
            if (!dragging) return
            setDragging(false)
            dialTo(Math.round(tRef.current * 2) / 2)
          }}
          onKeyDown={(e) => {
            const k = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[e.key]
            if (!k) return
            e.preventDefault()
            dialTo(clamp(Math.round(tRef.current * 2) + k, 0, 2) / 2)
          }}
        >
          <defs>
            <linearGradient id={`${gid}-arc`} gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="210" y2="0">
              <stop offset="0" stopColor="#ffd978" />
              <stop offset="0.5" stopColor="#ffb627" />
              <stop offset="1" stopColor="#ff6b3d" />
            </linearGradient>
            <radialGradient id={`${gid}-glow`}>
              <stop offset="0" stopColor="#ffb627" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ffb627" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path className="dial-track" d="M30 124A90 90 0 0 1 210 124" />
          <path
            className="dial-fill"
            d="M30 124A90 90 0 0 1 210 124"
            stroke={`url(#${gid}-arc)`}
            strokeDasharray={`${Math.max(0.01, ARC * t)} ${ARC}`}
          />
          {TICKS.map((k, i) => (
            <circle key={i} className={`tick-dot${t >= i / 2 - 0.001 ? ' on' : ''}`} cx={k.x} cy={k.y} r="3.5" />
          ))}
          {TICKS.map((k, i) => (
            <text
              key={i}
              className={`tick-lbl${level === i ? ' on' : ''}`}
              x={k.x}
              y={k.ly}
              textAnchor="middle"
              onClick={() => dialTo(i / 2)}
            >
              {levels[i]}
            </text>
          ))}
          <circle
            cx={kx}
            cy={ky}
            r={34 + 24 * t}
            fill={`url(#${gid}-glow)`}
            opacity={0.55 + 0.45 * t}
            style={{ pointerEvents: 'none' }}
          />
          <circle key={bump} className={`dial-knob${bump ? ' knob-bump' : ''}`} cx={kx} cy={ky} r="13" />
          <circle cx={kx} cy={ky} r="4.5" fill="#fff7e0" style={{ pointerEvents: 'none' }} />
        </svg>
        <div className="dial-read" aria-hidden="true">
          <span key={name} className={`dial-level${bump ? ' dial-swap' : ''}`}>
            {name}
          </span>
        </div>
      </div>
      <div className="tier-text" aria-live="polite">
        {summaries.map((s, i) => (
          <p key={i} aria-hidden={i !== level} className={i === level && bump ? 'dial-swap' : undefined}>
            {s}
          </p>
        ))}
      </div>
      <p className="tier-hint">
        {mine ? (
          tr('dial.mine')
        ) : (
          <>
            {tr('dial.exploring', { name, mine: levels[tier] })}
            <button type="button" onClick={() => dialTo(tier / 2)}>
              {tr('dial.backToMine')}
            </button>
          </>
        )}
      </p>
    </div>
  )
}
