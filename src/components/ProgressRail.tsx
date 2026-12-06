import { useEffect } from 'react'
import { MiniLantern } from './Lantern'
import { useT } from '../i18n'
import { useCountUp } from '../lib/motion'

/** The score card in small, pinned to the screen edge once the card itself
 *  has scrolled away: the same number, bar and task count, nothing else.
 *  While hidden it is inert, so it is never a tab stop you cannot see. */
export function ProgressRail({
  visible,
  completed,
  total,
  earned,
  maxPoints,
}: {
  visible: boolean
  completed: number
  total: number
  earned: number
  maxPoints: number
}) {
  const { t } = useT()
  const shownScore = useCountUp(earned)

  // Lets toasts sit above the bar on phones, where it is at the bottom.
  useEffect(() => {
    document.body.classList.toggle('has-bottom-bar', visible)
    return () => document.body.classList.remove('has-bottom-bar')
  }, [visible])

  return (
    <div
      role="group"
      aria-label={t('rail.label')}
      inert={!visible}
      className={`rail glass no-print${visible ? ' is-visible' : ''}`}
    >
      <div className="rail-in">
        <MiniLantern />
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline justify-between gap-3">
            <span className="num text-meta text-muted">
              <b className="text-body font-semibold text-ink">{shownScore}</b> {t('plan.score.of', { max: maxPoints })}
            </span>
            <span className="num text-caption text-muted">{t('plan.score.tasks', { done: completed, total })}</span>
          </p>
          <div className="meter mt-1.5" aria-hidden="true">
            <i style={{ transform: `scaleX(${Math.min(1, earned / maxPoints)})` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
