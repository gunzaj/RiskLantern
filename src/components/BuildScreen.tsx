import { useEffect, useRef, useState } from 'react'
import '../styles/assessment.css'
import { LanternMark } from './Lantern'
import { burstFrom, wait } from '../lib/motion'
import { useT } from '../i18n'

/** What the plan holds: real numbers from the answers just given. */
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

// The plan is already built when this screen opens, so nothing here pretends
// to be work in progress: the three numbers appear one after the other, the
// lantern lights, and the plan opens after three seconds at most.
const FIRST_MS = 300
const FACT_MS = 500
const HOLD_MS = 1100

/** The beat between the last answer and the plan. Skippable the whole time,
 *  and nearly instant under reduced motion. onDone fires once, whether by
 *  timer, button, or Skip. */
export function BuildScreen({ onDone, facts }: { onDone: () => void; facts: BuildFacts }) {
  const { t, tp } = useT()
  const [shown, setShown] = useState<number>(0) // facts revealed so far
  const lampRef = useRef<HTMLDivElement>(null)
  const onDoneRef = useRef(onDone)
  const firedRef = useRef(false)

  useEffect(() => {
    onDoneRef.current = onDone
  })

  const finish = () => {
    if (firedRef.current) return
    firedRef.current = true
    onDoneRef.current()
  }

  useEffect(() => {
    let alive = true
    async function run() {
      await wait(FIRST_MS)
      for (let i = 0; i < FACTS.length; i++) {
        if (!alive) return
        setShown(i + 1)
        await wait(FACT_MS)
      }
      if (!alive) return
      burstFrom(lampRef.current, 14, 90)
      await wait(HOLD_MS)
      if (alive) finish()
    }
    void run()
    return () => {
      alive = false
    }
  }, [])

  const done = shown >= FACTS.length

  return (
    <main className="p-4">
      <div
        className="night-panel on-night build"
        style={{ ['--lit' as string]: 0.1 + 0.9 * (shown / FACTS.length) }}
      >
        <button type="button" onClick={finish} className="link build-skip">
          {t('build.skip')}
        </button>
        <div ref={lampRef} className="build-lamp" aria-hidden="true">
          <LanternMark />
        </div>
        <h1 className="text-h1 font-extrabold" aria-live="polite">
          {done ? t('build.title.done') : t('build.title.running')}
        </h1>
        <p className="mt-2 text-meta text-on-night-muted">{done ? t('build.sub.done') : t('build.sub.running')}</p>
        <ul className="build-facts">
          {FACTS.map((f, i) => (
            <li key={f.key} className={i < shown ? 'is-in' : undefined}>
              <b className="num">{facts[f.key]}</b>
              <span>{tp(f.label, facts[f.key])}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={finish} className="btn btn-accent mt-8">
          {t('build.show')}
        </button>
      </div>
    </main>
  )
}
