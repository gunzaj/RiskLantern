import { useEffect, useRef, useState } from 'react'
import { Logo } from './ui'
import { MiniLantern } from './Lantern'

function useAnimatedNumber(target: number) {
  const [value, setValue] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    const from = current.current
    if (from === target) return
    let raf = 0
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 600)
      const eased = 1 - Math.pow(1 - p, 3)
      const v = Math.round(from + (target - from) * eased)
      current.current = v
      setValue(v)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return value
}

export function ProgressRail({
  visible,
  completed,
  total,
  earned,
  maxPoints,
  threshold,
}: {
  visible: boolean
  completed: number
  total: number
  earned: number
  maxPoints: number
  threshold: number
}) {
  const unlocked = completed >= threshold || earned >= maxPoints
  const shownScore = useAnimatedNumber(unlocked ? earned : 0)
  const [bannerOpen, setBannerOpen] = useState(false)
  const wasUnlocked = useRef(unlocked)

  useEffect(() => {
    if (unlocked && !wasUnlocked.current) {
      setBannerOpen(true)
      wasUnlocked.current = true
      const t = setTimeout(() => setBannerOpen(false), 5200)
      return () => clearTimeout(t)
    }
    wasUnlocked.current = unlocked
  }, [unlocked])

  const remaining = total - completed

  return (
    <div
      aria-label="Progress"
      className={`no-print fixed inset-x-0 z-40 border-stone-200/70 bg-surface/90 text-ink shadow-[0_1px_12px_rgba(0,0,0,0.06)] backdrop-blur-md transition-transform duration-300 ease-out max-md:bottom-0 max-md:border-t md:top-0 md:border-b ${
        visible ? 'translate-y-0' : 'max-md:translate-y-full md:-translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-2.5 sm:gap-4 md:px-6">
        <span key={completed} className="flare relative shrink-0">
          <MiniLantern earned={earned} max={maxPoints} />
          <Logo className="h-6 w-6 max-[1139px]:hidden" />
        </span>
        <span
          key={`count-${completed}`}
          className="bump shrink-0 font-data text-sm font-semibold text-ink"
        >
          <b>{completed}</b>
          <span className="text-muted">/{total}</span>
        </span>
        <span className="flex min-w-14 flex-1 gap-1" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i === completed - 1 ? 'pip-just' : ''} ${
                i < completed
                  ? 'bg-lantern-500'
                  : 'bg-stone-200/70'
              }`}
            />
          ))}
        </span>
        <span className="flex shrink-0 items-center gap-2.5 border-stone-200/70 pl-3 max-md:border-l md:min-w-36 md:pl-4">
          {unlocked ? (
            <span
              key={`score-${earned}`}
              className="bump font-data text-xl font-semibold leading-none text-ink"
            >
              {shownScore}
              <span className="text-xs font-normal text-muted"> /{maxPoints}</span>
            </span>
          ) : (
            <>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from({ length: threshold }, (_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${
                      i < Math.min(completed, threshold) ? 'bg-lantern-500' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </span>
              <span className="font-data text-[10px] leading-tight tracking-wide text-muted max-sm:hidden">
                Complete {Math.max(threshold - completed, 0)} more{' '}
                {threshold - completed === 1 ? 'task' : 'tasks'}
                <br />
                to reveal your score
              </span>
            </>
          )}
        </span>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ease-out border-stone-200/70 ${
          bannerOpen ? 'max-h-24 border-t' : 'max-h-0'
        }`}
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-6 py-3">
          <div>
            <p className="text-sm font-semibold">Security score unlocked</p>
            <p className="mt-0.5 text-xs text-muted">
              {remaining > 0
                ? `Only finished tasks count — single steps add nothing until the whole task is done.`
                : 'Everything on your list is done.'}
            </p>
          </div>
          <button
            onClick={() => setBannerOpen(false)}
            className="-mr-3 min-h-11 shrink-0 px-3 text-xs font-medium text-muted hover:text-ink"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
