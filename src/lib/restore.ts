import { QUESTIONS } from '../content/questions'
import { sanitizeAnswers, sanitizeDone, SCHEMA_VERSION } from './storage'
import type { Answers } from './types'

// Loading a saved plan file back in. The file is untrusted input: it may be
// damaged, edited by hand, or not ours at all. Nothing in it is ever run or
// rendered. One JSON block is read out of the text, and only question ids,
// answer values and task ids that this version knows are kept.

export const FILE_MARKER = 'risklantern-plan-data'
const MAX_BYTES = 4 * 1024 * 1024

export interface SavedPlan {
  answers: Answers
  basis: Answers
  done: Record<string, boolean>
  createdAt?: number
  checkedAt?: number
  incidentAt?: number
}

export type RestoreError = 'notOurs' | 'old' | 'damaged' | 'tooBig' | 'empty'

export type RestoreResult =
  | { ok: true; plan: SavedPlan; skipped: number }
  | { ok: false; error: RestoreError }

/** What goes into the saved file. */
export function filePayload(plan: SavedPlan, savedAt: number): Record<string, unknown> {
  return { app: 'risklantern', schema: SCHEMA_VERSION, savedAt, ...plan }
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

// Answers as they appear in a file: anything that is not a list of strings is
// dropped before the known-id check.
function rawAnswers(v: unknown): Answers {
  if (!isRecord(v)) return {}
  const out: Answers = {}
  for (const [k, values] of Object.entries(v)) {
    if (Array.isArray(values)) out[k] = values.filter((x): x is string => typeof x === 'string')
  }
  return out
}

const countValues = (a: Answers) => Object.values(a).reduce((n, v) => n + v.length, 0)
// A date from a file counts only if it is a real moment in the past: one in
// the future would hold the check-up back for as long as it said.
const stamp = (v: unknown, now: number) => (typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= now ? v : undefined)

/** Read a saved plan out of a file's text. Never throws. */
export function parsePlanFile(text: string, now: number = Date.now()): RestoreResult {
  if (text.length > MAX_BYTES) return { ok: false, error: 'tooBig' }
  const ours = text.includes('RiskLantern') || text.includes('risklantern')
  // The block is matched as text. The file is never parsed as HTML or run.
  const block = new RegExp(`<script type="application/json" id="${FILE_MARKER}">([\\s\\S]*?)</script>`).exec(text)
  let raw: unknown
  try {
    if (block) raw = JSON.parse(block[1])
    else if (text.trimStart().startsWith('{')) raw = JSON.parse(text)
    else return { ok: false, error: ours ? 'old' : 'notOurs' }
  } catch {
    return { ok: false, error: ours ? 'damaged' : 'notOurs' }
  }
  if (!isRecord(raw) || raw.app !== 'risklantern') return { ok: false, error: 'notOurs' }
  if (typeof raw.schema !== 'number') return { ok: false, error: 'damaged' }

  const given = rawAnswers(raw.answers)
  const answers = sanitizeAnswers(given)
  if (Object.keys(answers).length === 0) return { ok: false, error: 'empty' }
  const basisGiven = rawAnswers(raw.basis)
  const basis = Object.keys(basisGiven).length > 0 ? sanitizeAnswers(basisGiven) : answers
  const doneGiven = isRecord(raw.done) ? raw.done : {}
  const done = sanitizeDone(doneGiven)

  // What an older (or edited) file held that no longer applies here. A value
  // moved to a renamed question ("hardware wallet: yes") is not a loss.
  const known = new Set(QUESTIONS.map((q) => q.id))
  const droppedQuestions = Object.keys(given).filter((k) => !known.has(k) && k !== 'hww')
  const droppedValues = Object.entries(given)
    .filter(([k]) => known.has(k))
    .reduce((n, [k, values]) => n + Math.max(0, values.length - (answers[k]?.length ?? 0)), 0)
  const droppedDone = Object.entries(doneGiven).filter(([k, v]) => v === true && !done[k]).length
  const skipped = droppedQuestions.length + droppedValues + droppedDone

  return {
    ok: true,
    plan: {
      answers,
      basis,
      done,
      createdAt: stamp(raw.createdAt, now),
      checkedAt: stamp(raw.checkedAt, now),
      incidentAt: stamp(raw.incidentAt, now),
    },
    skipped: countValues(given) === 0 ? 0 : skipped,
  }
}
