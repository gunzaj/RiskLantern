import { QUESTIONS } from '../content/questions'
import { RECS } from '../content/recommendations'
import { normalizeSelection } from './questions'
import type { Answers } from './types'

export const SCHEMA_VERSION = 2
const KEY = 'risklantern.v1'
const DRAFT_KEY = 'risklantern.assessment.v1'
const FULL_KEY = 'risklantern.fullplan'
const EDIT_KEY = 'risklantern.answers-draft.v1'
const ALL_KEYS = [KEY, DRAFT_KEY, FULL_KEY, EDIT_KEY]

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

// "Do you use a hardware wallet?" became "Where is your crypto?". A saved
// "yes" still tells us one place for certain; "no" does not say whether the
// coins sit on an exchange or in an app, so that one is simply asked again.
function migrateAnswers(answers: Answers): Answers {
  const { hww, ...rest } = answers
  if (!hww || rest.crypto_where) return rest
  if (hww.includes('yes')) return { ...rest, crypto_where: ['cold'] }
  if (hww.includes('unknown')) return { ...rest, crypto_where: ['unsure'] }
  return rest
}

function sanitizeAnswers(raw: Answers): Answers {
  const answers = migrateAnswers(raw)
  const cleanAnswers: Answers = {}
  for (const [qid, values] of Object.entries(answers)) {
    const question = QUESTIONS.find((q) => q.id === qid)
    if (!question) continue
    const validValues = normalizeSelection(question, values)
    if (validValues.length > 0) cleanAnswers[qid] = validValues
  }
  return cleanAnswers
}

function sanitize(answers: Answers, done: Record<string, boolean>): Store {
  const cleanAnswers = sanitizeAnswers(answers)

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

export function clear() {
  try {
    ALL_KEYS.forEach((k) => localStorage.removeItem(k))
  } catch {
    // ignore
  }
}

/** Everything this app keeps in the browser, as it is stored. Held in memory
 *  only (never written anywhere), so an erase can be undone for a few seconds. */
export type Snapshot = Record<string, string>

export function snapshot(): Snapshot {
  const snap: Snapshot = {}
  try {
    for (const k of ALL_KEYS) {
      const v = localStorage.getItem(k)
      if (v !== null) snap[k] = v
    }
  } catch {
    // unavailable storage: nothing to keep
  }
  return snap
}

export function restore(snap: Snapshot) {
  try {
    for (const k of ALL_KEYS) {
      if (k in snap) localStorage.setItem(k, snap[k])
      else localStorage.removeItem(k)
    }
  } catch {
    // ignore
  }
}

// Whether the user asked to see the full plan instead of the short one.
export function loadFull(): boolean {
  try {
    return localStorage.getItem(FULL_KEY) === '1'
  } catch {
    return false
  }
}

export function saveFull(full: boolean) {
  try {
    if (full) localStorage.setItem(FULL_KEY, '1')
    else localStorage.removeItem(FULL_KEY)
  } catch {
    // private mode: the choice just won't survive a reload
  }
}

// Assessment draft: answers are saved on every change so a refresh or closed
// tab never wipes progress. Cleared when the plan is reached or everything
// is erased. Versioned and sanitized like the main store.
export function saveDraft(answers: Answers) {
  try {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, answers: sanitizeAnswers(answers) }),
    )
  } catch {
    // private mode etc., assessment still works in-memory
  }
}

export function loadDraft(): Answers {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as { version?: number; answers?: Answers }
      if (parsed.version === SCHEMA_VERSION) {
        return sanitizeAnswers(parsed.answers ?? {})
      }
    }
  } catch {
    // corrupted or unavailable storage, start fresh
  }
  return {}
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    // ignore
  }
}

// Edits on the Answers page that were not saved yet. Kept the same way as the
// assessment draft, so going back to the plan (or closing the tab) never
// throws them away silently. Cleared on save, discard or erase.
export function saveAnswersDraft(answers: Answers) {
  try {
    localStorage.setItem(
      EDIT_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, answers: sanitizeAnswers(answers) }),
    )
  } catch {
    // private mode etc., the page still works in-memory
  }
}

export function loadAnswersDraft(): Answers | null {
  try {
    const raw = localStorage.getItem(EDIT_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as { version?: number; answers?: Answers }
      if (parsed.version === SCHEMA_VERSION) return sanitizeAnswers(parsed.answers ?? {})
    }
  } catch {
    // corrupted or unavailable storage
  }
  return null
}

export function clearAnswersDraft() {
  try {
    localStorage.removeItem(EDIT_KEY)
  } catch {
    // ignore
  }
}
