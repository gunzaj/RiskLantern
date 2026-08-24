import { useEffect, useRef, useState } from 'react'
import { Logo } from './ui'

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
      className={`no-print fixed inset-x-0 z-40 border-nightline bg-night/95 text-[#efe9e1] shadow-lg backdrop-blur-md transition-transform duration-300 ease-out max-md:bottom-0 max-md:border-t md:top-0 md:border-b ${
        visible ? 'translate-y-0' : 'max-md:translate-y-full md:-translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-2.5 sm:gap-4 md:px-6">
        <span key={completed} className="flare relative shrink-0">
          <Logo className="h-6 w-6" />
        </span>
        <span
          key={`count-${completed}`}
          className="bump shrink-0 font-data text-sm font-semibold text-lantern-400"
        >
          <b>{completed}</b>
          <span className="text-[#efe9e1]/35">/{total}</span>
        </span>
        <span className="flex min-w-14 flex-1 gap-1" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i === completed - 1 ? 'pip-just' : ''} ${
                i < completed
                  ? 'bg-lantern-400 shadow-[0_0_10px_rgba(255,182,39,0.55)]'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </span>
        <span className="flex shrink-0 items-center gap-2.5 border-nightline pl-3 max-md:border-l md:min-w-36 md:pl-4">
          {unlocked ? (
            <span
              key={`score-${earned}`}
              className="bump font-data text-xl font-semibold leading-none text-lantern-400"
            >
              {shownScore}
              <span className="text-xs font-normal text-[#efe9e1]/35"> /{maxPoints}</span>
            </span>
          ) : (
            <>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from({ length: threshold }, (_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${
                      i < Math.min(completed, threshold) ? 'bg-lantern-400' : 'bg-white/15'
                    }`}
                  />
                ))}
              </span>
              <span className="font-data text-[10px] leading-tight tracking-wide text-[#efe9e1]/50 max-sm:hidden">
                {Math.max(threshold - completed, 0)} more to unlock
                <br />
                your score
              </span>
            </>
          )}
        </span>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ease-out border-nightline ${
          bannerOpen ? 'max-h-24 border-t' : 'max-h-0'
        }`}
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3">
          <div>
            <p className="text-sm font-semibold">Security score unlocked</p>
            <p className="mt-0.5 text-xs text-[#efe9e1]/55">
              {remaining > 0
                ? `Keep going — every box you tick adds points toward ${maxPoints}.`
                : 'Everything on your list is done.'}
            </p>
          </div>
          <button
            onClick={() => setBannerOpen(false)}
            className="shrink-0 text-xs font-medium text-[#efe9e1]/60 hover:text-[#efe9e1]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
