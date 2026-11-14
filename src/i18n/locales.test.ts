import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../content/questions'
import { RECS } from '../content/recommendations'
import { THREATS } from '../content/threats'
import { en, type UiKey } from './locales/en'
import { LOCALES } from './locales'
import type { LocalePack } from './index'

// Translations are plain data keyed by id and aligned by index, so the app
// would happily render a pack with a missing step or a dropped placeholder.
// These checks are what keep a translation from silently breaking progress
// (subtasks are saved by index), tool links, or the text a user reads.

const NON_ENGLISH = LOCALES.filter((l) => l.code !== 'en').map((l) => l.code)

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
const filled = (s: unknown): s is string => typeof s === 'string' && s.trim().length > 0

// Longer than English is normal (German, Portuguese); this still catches a
// note that has turned into a paragraph.
const NOTE_MAX = 192

// linkify() links a tool wherever a step names it, so a translation that drops
// the name also drops the link. Mirrors the aliases it matches on.
function toolAliases(tool: { name: string; url: string }): string[] {
  const host = new URL(tool.url).hostname.replace(/^www\./, '')
  const name = tool.name.replace(/\s*\(.*\)\s*$/, '').trim()
  return [host, name].filter((a) => a.length >= 3)
}

describe.each(NON_ENGLISH)('locale %s', (code) => {
  let pack: LocalePack
  const load = async () => (pack ??= (await import(`./locales/${code}/index.ts`)).default as LocalePack)

  it('translates every UI string and keeps its placeholders', async () => {
    await load()
    const keys = Object.keys(en) as UiKey[]
    expect(Object.keys(pack.ui).sort()).toEqual([...keys].sort())
    for (const key of keys) {
      const text = pack.ui[key]
      expect(filled(text), key).toBe(true)
      expect(placeholders(text), key).toEqual(placeholders(en[key]))
    }
  })

  it('translates every question and option', async () => {
    await load()
    const { questions } = pack.content
    expect(Object.keys(questions).sort()).toEqual(QUESTIONS.map((q) => q.id).sort())
    for (const q of QUESTIONS) {
      const tx = questions[q.id]
      expect(filled(tx.title), q.id).toBe(true)
      expect(filled(tx.help), `${q.id} help`).toBe(!!q.help)
      expect(Object.keys(tx.options).sort(), q.id).toEqual(q.options.map((o) => o.value).sort())
      for (const o of q.options) {
        expect(filled(tx.options[o.value].label), `${q.id}/${o.value}`).toBe(true)
        expect(filled(tx.options[o.value].hint), `${q.id}/${o.value} hint`).toBe(!!o.hint)
      }
    }
  })

  it('translates every threat', async () => {
    await load()
    const { threats } = pack.content
    expect(Object.keys(threats).sort()).toEqual(THREATS.map((t) => t.id).sort())
    for (const t of THREATS) {
      expect(filled(threats[t.id].name), t.id).toBe(true)
      expect(filled(threats[t.id].blurb), t.id).toBe(true)
      expect(threats[t.id].blurb, t.id).not.toBe(t.blurb)
    }
  })

  it('translates every recommendation with the same shape as the English one', async () => {
    await load()
    const { recs } = pack.content
    expect(Object.keys(recs).sort()).toEqual(RECS.map((r) => r.id).sort())
    for (const r of RECS) {
      const tx = recs[r.id]
      expect(filled(tx.title), `${r.id} title`).toBe(true)
      expect(tx.title, `${r.id} title`).not.toBe(r.title)
      expect(filled(tx.time), `${r.id} time`).toBe(true)
      expect(filled(tx.why), `${r.id} why`).toBe(true)
      expect(tx.why, `${r.id} why`).not.toBe(r.why)
      expect(filled(tx.need), `${r.id} need`).toBe(!!r.need)
      expect(filled(tx.warning), `${r.id} warning`).toBe(!!r.warning)
      expect(filled(tx.toolsTitle), `${r.id} toolsTitle`).toBe(!!r.toolsTitle)

      // Same length, because the plan stores progress by subtask index.
      expect(tx.steps?.length, `${r.id} steps`).toBe(r.steps.length)
      expect(tx.subtasks?.length, `${r.id} subtasks`).toBe(r.subtasks?.length)
      expect(tx.learn?.length, `${r.id} learn`).toBe(r.learn?.length)
      expect(tx.lookFor?.length, `${r.id} lookFor`).toBe(r.lookFor?.length)
      expect(tx.tools?.length, `${r.id} tools`).toBe(r.tools?.length)
      expect(tx.builtIn?.length, `${r.id} builtIn`).toBe(r.builtIn?.length)

      for (const l of tx.learn ?? []) expect(filled(l.q) && filled(l.a), `${r.id} learn`).toBe(true)
      for (const l of tx.lookFor ?? []) expect(filled(l), `${r.id} lookFor`).toBe(true)

      r.tools?.forEach((tool, i) => {
        const t = tx.tools![i]
        expect(filled(t.note), `${r.id} ${tool.name} note`).toBe(!!tool.note)
        if (t.note) expect(t.note.length, `${r.id} ${tool.name} note`).toBeLessThanOrEqual(NOTE_MAX)
        expect(t.tags?.length, `${r.id} ${tool.name} tags`).toBe(tool.tags?.length)
        for (const g of t.tags ?? []) expect(filled(g), `${r.id} ${tool.name} tag`).toBe(true)
      })
      r.builtIn?.forEach((b, i) => {
        const t = tx.builtIn![i]
        expect(filled(t.name), `${r.id} builtIn name`).toBe(true)
        expect(filled(t.note), `${r.id} ${b.name} note`).toBe(!!b.note)
        if (t.note) expect(t.note.length, `${r.id} ${b.name} note`).toBeLessThanOrEqual(NOTE_MAX)
        expect(t.tags?.length, `${r.id} ${b.name} tags`).toBe(b.tags?.length)
      })

      // A step that names a tool in English must still name it, or its link is lost.
      const aliases = (r.tools ?? []).flatMap((tool) => toolAliases(tool))
      const check = (english: string[], translated: string[] | undefined, label: string) =>
        english.forEach((line, i) => {
          for (const alias of aliases) {
            if (line.includes(alias)) {
              expect(translated?.[i], `${r.id} ${label}[${i}] must keep "${alias}"`).toContain(alias)
            }
          }
        })
      check(r.steps, tx.steps, 'steps')
      check(r.subtasks ?? [], tx.subtasks, 'subtasks')
    }
  })
})
