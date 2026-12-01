import { useEffect, useRef } from 'react'
import { burstFrom, useCountUp } from '../lib/motion'
import { Logo } from './ui'
import { useT } from '../i18n'
import '../styles/celebrate.css'

const FOCUSABLE = 'button, [href], [tabindex]:not([tabindex="-1"])'

/** Full-screen finish line shown when every task is done. */
export function Celebration({
  open,
  score = 1000,
  onClose,
  onSave,
  closeLabel,
  saveLabel,
}: {
  open: boolean
  score?: number
  onClose: () => void
  onSave?: () => void
  closeLabel?: string
  saveLabel?: string
}) {
  const { t } = useT()
  const ref = useRef<HTMLDivElement>(null)
  const lampRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  // Count starts at 0 when opened, then climbs once the headline has landed.
  const shown = useCountUp(open ? score : 0, 1700)

  // The parent passes a fresh onClose on every render. Reading it through a
  // ref keeps the effect below tied to open/close only; otherwise any parent
  // re-render replayed the bursts and pulled focus back to the first button.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    const timers = [200, 900, 1600].map((ms, i) =>
      setTimeout(() => burstFrom(lampRef.current, 26 - i * 4, 190 + i * 40), ms),
    )
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      timers.forEach(clearTimeout)
      document.removeEventListener('keydown', onKey)
      prev?.focus?.({ preventScroll: true })
    }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={ref}
      className="celebrate no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebrate-title"
    >
      <div className="bloom" aria-hidden="true" />
      <div className="cel-in">
        <div ref={lampRef} className="cel-big">
          <Logo className="h-full w-full" live />
        </div>
        <h2 id="celebrate-title">{t('cel.title')}</h2>
        <p className="cel-score" aria-label={t('cel.aria', { score })}>
          {shown} <small>/ {score}</small>
        </p>
        <p className="cel-msg">
          {t('cel.msg')}
        </p>
        <div className="cel-row">
          <button ref={closeRef} type="button" className="cel-btn primary" onClick={onClose}>
            {closeLabel ?? t('cel.close')}
          </button>
          {onSave && (
            <button type="button" className="cel-btn" onClick={onSave}>
              {saveLabel ?? t('cel.save')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
