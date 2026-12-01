import { useEffect, useRef, useState } from 'react'
import '../styles/assessment.css'
import { Logo } from './ui'
import { burstFrom, clamp, prefersReducedMotion, wait } from '../lib/motion'
import { useT } from '../i18n'

type Phase = 'running' | 'sealing' | 'done'

/** What the plan holds, shown while it is "built": real numbers from the
 *  answers just given, not generic progress lines. */
export interface BuildFacts {
  risks: number
  steps: number
  skips: number
}

const FACTS = [
  { key: 'risks', label: 'build.fact.risks' },
  { key: 'steps', label: 'build.fact.steps' },
  { key: 'skips', label: 'build.fact.skips' },
] as const

/** The beat between the last answer and the plan: about three seconds in
 *  which the numbers land one by one and the lantern lights. Skippable, and
 *  nearly instant under reduced motion. onDone fires once, whether by timer,
 *  button, or Skip. */
export function BuildScreen({ onDone, facts }: { onDone: () => void; facts: BuildFacts }) {
  const { t, tp } = useT()
  const [phase, setPhase] = useState<Phase>('running')
  const [shown, setShown] = useState<number>(0) // facts revealed so far
  const [closed, setClosed] = useState(false)
  const [merged, setMerged] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const lampRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLElement>(null)
  const onDoneRef = useRef(onDone)
  const firedRef = useRef(false)
  const skipRef = useRef(false)

  useEffect(() => {
    onDoneRef.current = onDone
  })

  const finish = () => {
    if (firedRef.current) return
    firedRef.current = true
    skipRef.current = true
    onDoneRef.current()
  }

  useEffect(() => {
    let alive = true
    const panel = panelRef.current
    const setLit = (v: number) => panel?.style.setProperty('--lit', String(clamp(v)))
    const ok = () => alive && !skipRef.current

    async function run() {
      setLit(0.05)
      await wait(300)
      if (!ok()) return
      const total = 1950
      const bar = barRef.current
      if (bar) {
        bar.style.transition = `width ${prefersReducedMotion() ? 80 : total}ms cubic-bezier(.4,.1,.3,1)`
        bar.style.width = '100%'
      }
      const t0 = performance.now()
      const tick = () => {
        if (!alive) return
        setLit(0.05 + 0.6 * clamp((performance.now() - t0) / total))
        if (!skipRef.current) requestAnimationFrame(tick)
      }
      tick()
      for (let i = 0; i < FACTS.length; i++) {
        await wait(650)
        if (!ok()) return
        setShown(i + 1)
      }
      await seal()
    }

    async function seal() {
      if (!alive) return
      setPhase('sealing')
      setClosed(true)
      await wait(450)
      if (!alive) return
      setMerged(true)
      await wait(350)
      if (!alive) return
      setLit(1)
      setPhase('done')
      burstFrom(lampRef.current, 22, 120)
      await wait(1400)
      if (alive) finish()
    }

    skipRef.current = false
    void run()
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const done = phase === 'done'
  const title = done
    ? t('build.title.done')
    : phase === 'sealing'
      ? t('build.title.sealing')
      : t('build.title.running')
  const sub = done ? t('build.sub.done') : t('build.sub.running')

  return (
    <div className="p-4">
      <div ref={panelRef} className="night-panel" style={{ position: 'relative' }}>
        {!done && (
          <button
            onClick={finish}
            className="absolute right-6 top-5 z-10 min-h-11 rounded-full px-3 text-[13px] text-[#a39d95] hover:text-white"
          >
            {t('build.skip')}
          </button>
        )}
        <div className={`build ${done ? 'done' : ''}`}>
          <div className={`build-stage ${done ? 'done' : ''}`} aria-hidden="true">
            <div className="lamp" ref={lampRef}>
              <Logo className="h-full w-full" live />
            </div>
            <div className={`dome${closed ? ' closed' : ''}${merged ? ' merge' : ''}`}>
              <div className="shutter l" />
              <div className="shutter r" />
            </div>
            <span className="ring" />
          </div>
          <div className="done-check" aria-hidden="true">
            <svg viewBox="0 0 14 14">
              <path className="build-check" d="M2 7.4 5.6 11 12 3.4" />
            </svg>
          </div>
          <h2 className="mt-1 min-h-[1.2em] text-[clamp(24px,5vw,32px)] font-extrabold" aria-live="polite">
            {title}
          </h2>
          <p className="mt-2 text-sm text-[#a39d95]">{sub}</p>
          <ul className="b-facts">
            {FACTS.map((f, i) => (
              <li key={f.key} className={i < shown || done ? 'in' : undefined}>
                <b className="font-data">{facts[f.key]}</b>
                <span>{tp(f.label, facts[f.key])}</span>
              </li>
            ))}
          </ul>
          <div className="b-bar" aria-hidden="true">
            <i ref={barRef} />
          </div>
          <div className="b-actions">
            <button
              onClick={finish}
              disabled={!done}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-lantern-400 px-8 py-3 text-[15px] font-semibold text-on-accent disabled:pointer-events-none"
            >
              {t('build.show')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
