import { useId } from 'react'
import { LANTERN_STAGES, litShare, nextStageHint, stageIndex, visualLit } from '../lib/lantern'
import { useT } from '../i18n'
import '../styles/lantern.css'

const BODY = 'M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z'

/** The logo lantern, drawn in layers that all follow --lit: the glass fills,
 *  the flame grows, the halo widens. Size comes from the parent. */
export function LanternMark() {
  const gid = useId().replace(/:/g, '')
  return (
    <div className="lantern-mark" data-lantern-mark>
      <div className="lantern-halo" data-lantern-halo aria-hidden="true" />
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
        <path className="l-glass" d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-ig)`} d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-top)`} d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-hl)`} d="M23 28.5l-1.6 15c-.1 1 .3 1.8 1 2l.6-16.6z" />
        <path className="l-edge" fill="none" strokeWidth="2.5" d={BODY} />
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
    </div>
  )
}

const litStyle = (earned: number, max: number) => ({
  ['--lit' as string]: visualLit(litShare(earned, max)),
})

/** In-flow panel for screens too narrow for the hanging lantern. */
export function Lantern({
  earned,
  max,
  showPoints,
  className = '',
  glow,
}: {
  earned: number
  max: number
  showPoints: boolean
  className?: string
  glow?: number
}) {
  const { t } = useT()
  const share = litShare(earned, max)
  const stage = LANTERN_STAGES[stageIndex(share)]
  return (
    <div
      className={`night-panel lantern-panel no-print${share >= 1 ? ' full' : ''} ${className}`}
      style={litStyle(glow ?? earned, max)}
    >
      <p className="lantern-eyebrow font-data text-[11px] font-semibold uppercase tracking-[0.18em]">
        {t('lantern.eyebrow')}
      </p>
      <div className="lantern-wrap">
        <LanternMark />
        <div className="lantern-pool" aria-hidden="true" />
      </div>
      <h2 key={stage.id} className="lantern-stage swap">
        {t(`lantern.stage.${stage.id}.name`)}
      </h2>
      <p className="lantern-sub" aria-live="polite">
        {t(`lantern.stage.${stage.id}.sub`)}
      </p>
      {showPoints && (
        <p className="lantern-score font-data">
          <b>{earned}</b> {t('lantern.pointsSuffix', { max })}
        </p>
      )}
    </div>
  )
}

/** Hangs from the top of the screen beside the plan: always in view, with the
 *  top threats going from dark to lit as they are covered. */
export function HangingLantern({
  earned,
  max,
  showPoints,
  threats,
  glow,
}: {
  earned: number
  max: number
  showPoints: boolean
  /** Points-equivalent of work in progress: steps ticked inside unfinished
   *  tasks light the flame a little, though only finished tasks score. */
  glow?: number
  threats: { id: string; name: string; covered: boolean }[]
}) {
  const { t } = useT()
  const share = litShare(earned, max)
  const stage = LANTERN_STAGES[stageIndex(share)]
  const hint = showPoints ? nextStageHint(earned, max) : null
  return (
    <>
      <div className="hang-wash no-print" style={litStyle(glow ?? earned, max)} aria-hidden="true" />
      <aside
        className={`hang no-print${share >= 1 ? ' full' : ''}`}
        style={litStyle(glow ?? earned, max)}
        aria-label={t('lantern.eyebrow')}
      >
        <div className="hang-chain" aria-hidden="true" />
        <div className="hang-lamp">
          <LanternMark />
        </div>
        <h2 key={stage.id} className="hang-stage swap" aria-live="polite">
          {t(`lantern.stage.${stage.id}.name`)}
        </h2>
        <ul className="hang-threats">
          {threats.map((th) => (
            <li key={th.id} className={th.covered ? 'seen' : undefined}>
              <span>{th.name}</span>
              <em>{th.covered ? t('lantern.lit') : t('lantern.dark')}</em>
            </li>
          ))}
        </ul>
        {hint && (
          <p className="hang-next font-data">
            {t('lantern.next', { points: hint.points, name: t(`lantern.stage.${hint.id}.name`) })}
          </p>
        )}
        {showPoints && (
          <p className="hang-pts font-data">
            <b>{earned}</b> {t('lantern.pointsSuffix', { max })}
          </p>
        )}
      </aside>
    </>
  )
}

/** Small live lantern for the progress rail. */
export function MiniLantern({
  earned,
  max,
  className = '',
  glow,
}: {
  earned: number
  max: number
  className?: string
  glow?: number
}) {
  return (
    <span className={`mini-lantern ${className}`} style={litStyle(glow ?? earned, max)}>
      <LanternMark />
    </span>
  )
}
