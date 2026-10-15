import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './questions'
import { RECS } from './recommendations'
import { THREATS } from './threats'
import questionsSrc from './questions.ts?raw'
import recsSrc from './recommendations.ts?raw'
import threatsSrc from './threats.ts?raw'
import engineSrc from '../lib/engine.ts?raw'

// Flags are plain strings, so a typo like f.has('crypto.lage') would
// silently never match. These checks catch that and other broken references.

const definedFlags = new Set(QUESTIONS.flatMap((q) => q.options.flatMap((o) => o.flags ?? [])))
const prefixes = new Set([...definedFlags].map((f) => f.split('.')[0]))

function referencedFlags(src: string): string[] {
  return [...src.matchAll(/'([a-z]+\.[a-z-]+)'/g)]
    .map((m) => m[1])
    .filter((s) => prefixes.has(s.split('.')[0]))
}

const dupes = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i)

describe('content integrity', () => {
  it('only references flags that some answer can set', () => {
    for (const [file, src] of Object.entries({ recsSrc, threatsSrc, engineSrc, questionsSrc })) {
      const unknown = referencedFlags(src).filter((f) => !definedFlags.has(f))
      expect(unknown, file).toEqual([])
    }
  })

  it('only points recommendations at threats that exist', () => {
    const threatIds = new Set(THREATS.map((t) => t.id))
    const broken = RECS.flatMap((r) => r.threats.filter((t) => !threatIds.has(t)).map((t) => `${r.id} → ${t}`))
    expect(broken).toEqual([])
  })

  it('has unique ids', () => {
    expect(dupes(RECS.map((r) => r.id))).toEqual([])
    expect(dupes(THREATS.map((t) => t.id))).toEqual([])
    expect(dupes(QUESTIONS.map((q) => q.id))).toEqual([])
    for (const q of QUESTIONS) expect(dupes(q.options.map((o) => o.value)), q.id).toEqual([])
  })

  it('gives every recommendation at least one threat and step', () => {
    for (const r of RECS) {
      expect(r.threats.length, r.id).toBeGreaterThan(0)
      expect(r.steps.length, r.id).toBeGreaterThan(0)
    }
  })
})
