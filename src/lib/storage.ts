import { QUESTIONS } from '../content/questions'
import { RECS } from '../content/recommendations'
import type { Answers } from './types'

export const SCHEMA_VERSION = 2
const KEY = 'risklantern.v1'

interface Store {
  version: number
  answers: Answers
  done: Record<string, boolean>
}

// Valid done keys: action ids plus "id:index" subtask keys. Anything else
// (e.g. from an older content version) is stale and gets dropped.
function validDoneKeys(): Set<string> {
  const keys = new Set<string>()
  for (const rec of RECS) {
    keys.add(rec.id)
    rec.subtasks?.forEach((_s, i) => keys.add(`${rec.id}:${i}`))
  }
  return keys
}

function sanitize(answers: Answers, done: Record<string, boolean>): Store {
  const cleanAnswers: Answers = {}
  for (const [qid, values] of Object.entries(answers)) {
    const question = QUESTIONS.find((q) => q.id === qid)
    if (!question) continue
    const validValues = values.filter((v) => question.options.some((o) => o.value === v))
    if (validValues.length > 0) cleanAnswers[qid] = validValues
  }

  const keys = validDoneKeys()
  const cleanDone: Record<string, boolean> = {}
  for (const [k, v] of Object.entries(done)) {
    if (v && keys.has(k)) cleanDone[k] = true
  }

  return { version: SCHEMA_VERSION, answers: cleanAnswers, done: cleanDone }
}

export function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Store>
      // Old or unknown schema versions start fresh rather than misbehaving.
      if (parsed.version === SCHEMA_VERSION) {
        return sanitize(parsed.answers ?? {}, parsed.done ?? {})
      }
    }
  } catch {
    // corrupted or unavailable storage, start fresh
  }
  return { version: SCHEMA_VERSION, answers: {}, done: {} }
}

export function save(store: Pick<Store, 'answers' | 'done'>) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ ...store, version: SCHEMA_VERSION } satisfies Store),
    )
  } catch {
    // private mode etc., app still works in-memory
  }
}

// Saves answers without touching progress, e.g. while the assessment is
// still in flight.
export function saveAnswers(answers: Answers) {
  save({ answers, done: load().done })
}

export function clear() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
