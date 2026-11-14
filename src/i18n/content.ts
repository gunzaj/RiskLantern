import type { Question, Rec, Threat } from '../lib/types'
import { getContent } from './index'
import type { Locale } from './locales'

// Translated text for the content modules. Structure and logic (flags, scoring,
// ids, urls) stay in src/content; a locale only supplies the words, keyed by id.
// Anything a locale leaves out falls back to the English original, so a gap
// shows up as English text instead of a blank.

export interface QuestionText {
  title: string
  help?: string
  /** Keyed by option value. */
  options: Record<string, { label: string; hint?: string }>
}

export interface ThreatText {
  name: string
  blurb: string
}

export interface RecText {
  title: string
  time: string
  need?: string
  warning?: string
  toolsTitle?: string
  why: string
  /** Same length and order as the English steps. */
  steps: string[]
  /** Same length and order as the English subtasks: progress is saved by index. */
  subtasks?: string[]
  learn?: { q: string; a: string }[]
  lookFor?: string[]
  /** Same order as the English tools. Names and urls are not translated. */
  tools?: { note?: string; tags?: string[] }[]
  /** Same order as the English built-in options. */
  builtIn?: { name: string; note?: string; tags?: string[] }[]
}

export interface ContentPack {
  questions: Record<string, QuestionText>
  threats: Record<string, ThreatText>
  recs: Record<string, RecText>
}

export function localizeQuestion(q: Question, locale?: Locale): Question {
  const tx = getContent(locale)?.questions[q.id]
  if (!tx) return q
  return {
    ...q,
    title: tx.title ?? q.title,
    help: q.help === undefined ? undefined : (tx.help ?? q.help),
    options: q.options.map((o) => {
      const ot = tx.options?.[o.value]
      if (!ot) return o
      return {
        ...o,
        label: ot.label ?? o.label,
        hint: o.hint === undefined ? undefined : (ot.hint ?? o.hint),
      }
    }),
  }
}

export function localizeThreat(threat: Threat, locale?: Locale): Threat {
  const tx = getContent(locale)?.threats[threat.id]
  return tx ? { ...threat, name: tx.name ?? threat.name, blurb: tx.blurb ?? threat.blurb } : threat
}

export function localizeRec(rec: Rec, locale?: Locale): Rec {
  const tx = getContent(locale)?.recs[rec.id]
  if (!tx) return rec
  return {
    ...rec,
    title: tx.title ?? rec.title,
    time: tx.time ?? rec.time,
    need: rec.need === undefined ? undefined : (tx.need ?? rec.need),
    warning: rec.warning === undefined ? undefined : (tx.warning ?? rec.warning),
    toolsTitle: rec.toolsTitle === undefined ? undefined : (tx.toolsTitle ?? rec.toolsTitle),
    why: tx.why ?? rec.why,
    steps: tx.steps ?? rec.steps,
    subtasks: rec.subtasks === undefined ? undefined : (tx.subtasks ?? rec.subtasks),
    learn: rec.learn?.map((l, i) => ({ q: tx.learn?.[i]?.q ?? l.q, a: tx.learn?.[i]?.a ?? l.a })),
    lookFor: rec.lookFor?.map((l, i) => tx.lookFor?.[i] ?? l),
    tools: rec.tools?.map((t, i) => ({
      ...t,
      note: t.note === undefined ? undefined : (tx.tools?.[i]?.note ?? t.note),
      tags: t.tags?.map((g, j) => tx.tools?.[i]?.tags?.[j] ?? g),
    })),
    builtIn: rec.builtIn?.map((b, i) => ({
      ...b,
      name: tx.builtIn?.[i]?.name ?? b.name,
      note: b.note === undefined ? undefined : (tx.builtIn?.[i]?.note ?? b.note),
      tags: b.tags?.map((g, j) => tx.builtIn?.[i]?.tags?.[j] ?? g),
    })),
  }
}
