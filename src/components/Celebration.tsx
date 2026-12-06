import { useEffect, useRef } from 'react'
import { burstFrom, useCountUp } from '../lib/motion'
import { useDialog } from '../lib/useDialog'
import { Logo } from './ui'
import { useT } from '../i18n'
import '../styles/celebrate.css'

/** Full-screen finish line shown when every task is done. Everything is on
 *  screen and usable at once; the whole entrance is over in about a second. */
export function Celebration({
  open,
  score = 1000,
  max = 1000,
  onClose,
  onSave,
}: {
  open: boolean
  score?: number
  max?: number
  onClose: () => void
  onSave?: () => void
}) {
  const { t } = useT()
  const ref = useRef<HTMLDivElement>(null)
  const lampRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  // Visible from the first frame, climbing from zero while the screen fades in.
  const shown = useCountUp(open ? score : 0, 900, 0)

  useDialog(ref, open, onClose, { initialFocus: closeRef })

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => burstFrom(lampRef.current, 22, 180), 150)
    return () => clearTimeout(timer)
  }, [open])

  if (!open) return null

  return (
    <div
      ref={ref}
      className="celebrate on-night no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebrate-title"
      tabIndex={-1}
    >
      <div className="cel-bloom" aria-hidden="true" />
      <div className="cel-in">
        <div ref={lampRef} className="cel-lamp">
          <Logo className="h-full w-full" live />
        </div>
        <h2 id="celebrate-title" className="text-display font-extrabold">
          {t('cel.title')}
        </h2>
        <p className="cel-score num" aria-label={t('cel.score', { score, max })}>
          <b>{shown}</b> {t('plan.score.of', { max })}
        </p>
        <p className="cel-msg">{t('cel.msg')}</p>
        <div className="cel-row">
          <button ref={closeRef} type="button" className="btn btn-accent" onClick={onClose}>
            {t('cel.close')}
          </button>
          {onSave && (
            <button type="button" className="btn cel-ghost" onClick={onSave}>
              {t('plan.save')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
