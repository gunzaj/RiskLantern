import { useId } from 'react'
import { useT } from '../i18n'
import '../styles/lantern.css'

const BODY = 'M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z'

/** The logo lantern, drawn in layers that all follow --lit (0..1): the glass
 *  fills, the flame grows, the halo widens. --lit is set once on the plan page
 *  and inherited, so every lantern on screen shows the same light. Size comes
 *  from the parent. */
export function LanternMark() {
  const gid = useId().replace(/:/g, '')
  return (
    <div className="lantern-mark" data-lantern-mark>
      <div className="lantern-halo" aria-hidden="true" />
      <svg className="lantern-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id={`${gid}-ig`} cx="50%" cy="70%" r="75%">
            <stop className="lg-a" offset="0" />
            <stop className="lg-b" offset="0.35" />
            <stop className="lg-c" offset="0.75" />
            <stop className="lg-d" offset="1" />
          </radialGradient>
          <linearGradient id={`${gid}-top`} x1="0" y1="0" x2="0" y2="1">
            <stop className="lg-shade" offset="0" stopOpacity="0.55" />
            <stop className="lg-shade" offset="0.45" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${gid}-hl`} x1="0" y1="0" x2="0" y2="1">
            <stop className="lg-shine" offset="0" stopOpacity="0.55" />
            <stop className="lg-shine" offset="1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="l-handle" d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" strokeWidth="4" strokeLinecap="round" />
        <rect className="l-metal" x="16" y="15" width="32" height="7" rx="3.5" />
        <path className="l-glass" d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-ig)`} d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-top)`} d={BODY} />
        <path className="l-inner" fill={`url(#${gid}-hl)`} d="M23 28.5l-1.6 15c-.1 1 .3 1.8 1 2l.6-16.6z" />
        <path className="l-edge" fill="none" strokeWidth="2.5" d={BODY} />
        <circle className="l-ember" cx="32" cy="45.5" r="1.6" />
        <g className="l-flame">
          <g className="l-flick">
            <path className="l-flame-out" d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z" />
          </g>
          <g className="l-flick i">
            <path className="l-flame-in" d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z" />
          </g>
        </g>
        <rect className="l-metal" x="18" y="52.5" width="28" height="6" rx="3" />
      </svg>
    </div>
  )
}

/** Hangs from the top of the screen beside the plan on wide screens: the same
 *  score as the card, plus the top risks and whether the plan covers them yet. */
export function HangingLantern({
  earned,
  max,
  completed,
  total,
  threats,
}: {
  earned: number
  max: number
  completed: number
  total: number
  threats: { id: string; name: string; covered: boolean }[]
}) {
  const { t } = useT()
  return (
    <>
      <div className="hang-wash no-print" aria-hidden="true" />
      <aside className="hang no-print" aria-label={t('lantern.label')}>
        <div className="hang-chain" aria-hidden="true" />
        <div className="hang-lamp">
          <LanternMark />
        </div>
        <p className="hang-pts num">
          <b>{earned}</b> {t('plan.score.of', { max })}
        </p>
        <p className="hang-tasks num">{t('plan.score.tasks', { done: completed, total })}</p>
        <ul className="hang-threats">
          {threats.map((th) => (
            <li key={th.id} className={th.covered ? 'seen' : undefined}>
              <span>{th.name}</span>
              <em>{th.covered ? t('plan.covered') : t('plan.notCovered')}</em>
            </li>
          ))}
        </ul>
      </aside>
    </>
  )
}

/** Small live lantern for the progress rail. */
export function MiniLantern({ className = '' }: { className?: string }) {
  return (
    <span className={`mini-lantern ${className}`}>
      <LanternMark />
    </span>
  )
}
