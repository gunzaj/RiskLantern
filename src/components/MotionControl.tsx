import { useT } from '../i18n'
import { setMotionMode, useMotionMode, type MotionMode } from '../lib/motionMode'

const MODES: { id: MotionMode; key: 'motion.full' | 'motion.subtle' | 'motion.reduced' }[] = [
  { id: 'full', key: 'motion.full' },
  { id: 'subtle', key: 'motion.subtle' },
  { id: 'reduced', key: 'motion.reduced' },
]

/** Compact segmented control for Full / Subtle / Reduced motion. */
export function MotionControl({ compact = false }: { compact?: boolean }) {
  const { t } = useT()
  const mode = useMotionMode()

  return (
    <div className="motion-ctrl no-print" role="group" aria-label={t('motion.label')}>
      {!compact && <span className="motion-ctrl-label max-sm:hidden">{t('motion.label')}</span>}
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          className="motion-ctrl-btn"
          aria-pressed={mode === m.id}
          onClick={() => setMotionMode(m.id)}
        >
          {t(m.key)}
        </button>
      ))}
    </div>
  )
}
