import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './questions'
import { RECS } from './recommendations'
import { THREATS } from './threats'
import { computeFlags } from '../lib/engine'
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

  it('keeps money inheritance advice when the user also holds crypto', () => {
    const rec = RECS.find((r) => r.id === 'money-inheritance')!
    const flags = computeFlags({
      family: ['yes'],
      money_accounts: ['bank', 'crypto'],
      crypto_holdings: ['medium'],
    })
    expect(rec.show!(flags)).toBe(true)
  })

  it('only offers SLIP-39 to someone who can use a hardware wallet', () => {
    const rec = RECS.find((r) => r.id === 'slip39')!
    const flags = (hww: string) =>
      computeFlags({
        family: ['yes'],
        money_accounts: ['crypto'],
        crypto_holdings: ['small'],
        hww: [hww],
      })
    expect(rec.show!(flags('no'))).toBe(false)
    expect(rec.show!(flags('yes'))).toBe(true)
  })
})

describe('beginner guidance', () => {
  const nonEmpty = (s: unknown) => typeof s === 'string' && s.trim().length > 0

  it('marks at most one tool per task as the beginner pick', () => {
    for (const r of RECS) {
      expect((r.tools ?? []).filter((t) => t.pick).length, r.id).toBeLessThanOrEqual(1)
    }
  })

  it('gives every explainer a question and an answer', () => {
    for (const r of RECS) {
      for (const l of r.learn ?? []) {
        expect(nonEmpty(l.q) && nonEmpty(l.a), `${r.id}: ${l.q}`).toBe(true)
      }
    }
  })

  it('keeps tags non-empty and tool notes short', () => {
    for (const r of RECS) {
      const items = [...(r.tools ?? []), ...(r.builtIn ?? [])]
      for (const t of items) {
        for (const tag of t.tags ?? []) expect(nonEmpty(tag), `${r.id}: ${t.name}`).toBe(true)
        if (t.note !== undefined) {
          expect(nonEmpty(t.note), `${r.id}: ${t.name}`).toBe(true)
          expect(t.note.length, `${r.id}: ${t.name}`).toBeLessThanOrEqual(160)
        }
      }
    }
  })

  it('names every built-in option and lookFor line', () => {
    for (const r of RECS) {
      for (const b of r.builtIn ?? []) expect(nonEmpty(b.name), r.id).toBe(true)
      for (const l of r.lookFor ?? []) expect(nonEmpty(l), r.id).toBe(true)
    }
  })
})
