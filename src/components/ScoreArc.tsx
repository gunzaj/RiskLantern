import { useId } from 'react'
import { LanternCanvas } from './LanternCanvas'
import { shareForLit } from '../lib/lantern'

const RADIUS = 90
const ARC_LENGTH = Math.PI * RADIUS

/** Semicircular progress arc (0 / 500 / 1000) with living <canvas> lantern
 *  inside and optional thin green hover/focus score-gain preview arc. */
export function ScoreArc({
  score,
  maxPoints = 1000,
  previewPoints = 0,
  compact = false,
  label = 'Security score',
  lantern,
}: {
  /** Lantern brightness, 0..1. The arc always shows plan points; the lantern
   *  may start partly lit from habits already in place. */
  lantern?: number
  score: number
  maxPoints?: number
  previewPoints?: number
  compact?: boolean
  label?: string
}) {
  const gradId = useId()
  const clamped = Math.max(0, Math.min(maxPoints, score))
  const share = maxPoints > 0 ? clamped / maxPoints : 0
  const fillOffset = ARC_LENGTH * (1 - share)

  const previewTarget = Math.min(maxPoints, clamped + Math.max(0, previewPoints))
  const previewShare = maxPoints > 0 ? previewTarget / maxPoints : share
  const hasPreview = previewPoints > 0 && previewTarget > clamped
  const previewSpan = ARC_LENGTH * (previewShare - share)
  const previewDashOffset = -(ARC_LENGTH * share)

  // Knob coordinates along the top semicircle (center 120, 128, r 90)
  const angle = Math.PI + Math.PI * share
  const kx = 120 + Math.cos(angle) * RADIUS
  const ky = 128 + Math.sin(angle) * RADIUS

  // Tick dots at 0, 250, 500, 750, 1000
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const a = Math.PI + Math.PI * t
    return { x: 120 + Math.cos(a) * RADIUS, y: 128 + Math.sin(a) * RADIUS }
  })

  return (
    <div className={`score-arc-wrap${compact ? ' is-compact' : ''}`}>
      <svg
        className="score-arc-svg"
        viewBox="0 0 240 160"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={maxPoints}
        aria-valuenow={clamped}
      >
        <defs>
          <clipPath id={`${gradId}-clip`}>
            <rect x="0" y="0" width="240" height="128" />
          </clipPath>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="30" y1="128" x2="210" y2="128">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#ffb627" />
            <stop offset="100%" stopColor="#3f6f4f" />
          </linearGradient>
        </defs>

        <path className="score-arc-track" d="M 30 128 A 90 90 0 0 1 210 128" />

        {ticks.map((pt, i) => (
          <circle key={i} className="score-arc-tick" cx={pt.x} cy={pt.y} r={compact ? 2.5 : 3} />
        ))}

        {share > 0 && ARC_LENGTH * share >= (compact ? 30 : 8) && (
          <path
            className="score-arc-fill"
            clipPath={`url(#${gradId}-clip)`}
            d="M 30 128 A 90 90 0 0 1 210 128"
            stroke={`url(#${gradId})`}
            strokeDasharray={ARC_LENGTH}
            strokeDashoffset={fillOffset}
          />
        )}

        {hasPreview && (
          <path
            className="score-arc-preview"
            data-preview-arc="true"
            d="M 30 128 A 90 90 0 0 1 210 128"
            strokeDasharray={`${previewSpan} ${ARC_LENGTH}`}
            strokeDashoffset={previewDashOffset}
          />
        )}

        <circle className="score-arc-knob" cx={kx} cy={ky} r={compact ? 6.5 : 8} />

        {!compact && (
          <>
            <text className="score-arc-label" x="30" y="150" textAnchor="middle">
              0
            </text>
            <text className="score-arc-label" x="120" y="24" textAnchor="middle">
              500
            </text>
            <text className="score-arc-label" x="210" y="150" textAnchor="middle">
              {maxPoints}
            </text>
          </>
        )}
      </svg>
      <div className="score-arc-lantern">
        <LanternCanvas share={lantern === undefined ? share : shareForLit(lantern)} />
      </div>
    </div>
  )
}
