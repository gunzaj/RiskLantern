import { QUESTIONS } from '../content/questions'
import { RECS } from '../content/recommendations'
import { normalizeSelection } from './questions'
import type { Answers } from './types'
import { applyAnswers, type PlanChange } from './update'
import type { Locale } from '../i18n'
import { CHECKUP_AFTER_DAYS } from './checkupRhythm'

export const SCHEMA_VERSION = 2
const DAY_MS = 24 * 60 * 60 * 1000
export const KEY = 'risklantern.v1'
const DRAFT_KEY = 'risklantern.assessment.v1'
const FULL_KEY = 'risklantern.fullplan'
const EDIT_KEY = 'risklantern.answers-draft.v1'
const STORY_KEY = 'risklantern.whatif.v1'
const CHECKUP_KEY = 'risklantern.checkup-draft.v1'
const ALL_KEYS = [KEY, DRAFT_KEY, FULL_KEY, EDIT_KEY, STORY_KEY, CHECKUP_KEY]

export interface Store {
  version: number
  answers: Answers
  done: Record<string, boolean>
  /** The answers the plan is built from (see lib/update.ts). Saved plans from
   *  before this field existed have none, which reads as "same as answers". */
  basis: Answers
  /** When the plan was first built, and when it was last checked (ms). Saved
   *  plans from before these existed get "now" the first time they are saved. */
  createdAt?: number
  checkedAt?: number
  /** "Not now" on the check-up offer: when it was said. */
  snoozedAt?: number
  /** When "this happened in the last 30 days" was answered. Thirty days on,
   *  the incident is no longer recent and the answer reads as "longer ago". */
  incidentAt?: number
}

// "Recent" means the last 30 days. The answer is only true for so long.
export const RECENT_DAYS = 30
const hasRecentIncident = (answers: Answers) => (answers.incident_recent ?? []).some((v) => v !== 'none')
const sameValues = (a: string[] = [], b: string[] = []) => a.length === b.length && a.every((v) => b.includes(v))
const longerAgo = (answers: Answers): Answers =>
  hasRecentIncident(answers) ? { ...answers, incident_recent: ['none'] } : answers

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

export function sanitizeAnswers(raw: Answers): Answers {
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

export function sanitizeDone(done: Record<string, unknown>): Record<string, boolean> {
  const keys = validDoneKeys()
  const cleanDone: Record<string, boolean> = {}
  for (const [k, v] of Object.entries(done)) {
    if (v === true && keys.has(k)) cleanDone[k] = true
  }
  return cleanDone
}

const time = (v: unknown): number | undefined => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : undefined)

function sanitize(parsed: Partial<Store>): Store {
  const answers = sanitizeAnswers(parsed.answers ?? {})
  const store: Store = {
    version: SCHEMA_VERSION,
    answers,
    done: sanitizeDone(parsed.done ?? {}),
    basis: parsed.basis && Object.keys(parsed.basis).length > 0 ? sanitizeAnswers(parsed.basis) : answers,
  }
  for (const key of ['createdAt', 'checkedAt', 'snoozedAt', 'incidentAt'] as const) {
    const value = time(parsed[key])
    if (value) store[key] = value
  }
  return store
}

const empty = (): Store => ({ version: SCHEMA_VERSION, answers: {}, done: {}, basis: {} })

export function load(now: number = Date.now()): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Store>
      // Old or unknown schema versions start fresh rather than misbehaving.
      if (parsed.version === SCHEMA_VERSION) {
        const store = sanitize(parsed)
        // An incident that was recent thirty days ago is not recent now: the
        // urgent steps leave the top of the plan, the raised risk stays.
        if (store.incidentAt && now - store.incidentAt > RECENT_DAYS * DAY_MS) {
          return { ...store, answers: longerAgo(store.answers), basis: longerAgo(store.basis), incidentAt: undefined }
        }
        return store
      }
    }
  } catch {
    // corrupted or unavailable storage, start fresh
  }
  return empty()
}

/** Save the plan. Fields left out keep their stored value, so a caller that
 *  only changed the ticks cannot lose the dates or the basis. */
export function save(store: Pick<Store, 'answers' | 'done'> & Partial<Store>, now: number = Date.now()) {
  try {
    const current = load(now)
    const hasPlan = Object.keys(store.answers).length > 0
    const next: Store = {
      ...current,
      ...store,
      basis: store.basis ?? (Object.keys(current.basis).length > 0 ? current.basis : store.answers),
      version: SCHEMA_VERSION,
    }
    if (hasPlan && !next.createdAt) next.createdAt = now
    // The 30 days count from when the answer was given or changed. A plan
    // saved before this date existed starts counting now. A date that comes
    // with the data (a restored file) is kept.
    if (!hasRecentIncident(next.answers)) delete next.incidentAt
    else if (store.incidentAt === undefined) {
      const changed = !sameValues(current.answers.incident_recent, next.answers.incident_recent)
      if (changed || !current.incidentAt) next.incidentAt = now
    }
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // private mode etc., app still works in-memory
  }
}

/** Take new answers into the saved plan: finished tasks keep their points,
 *  and the caller is told what changed in the plan (see lib/update.ts). */
export function commitAnswers(next: Answers, locale?: Locale): PlanChange {
  const current = load()
  const { state, change } = applyAnswers(
    { answers: current.answers, basis: current.basis, done: current.done },
    sanitizeAnswers(next),
    locale,
  )
  save({ ...current, ...state })
  lastChange = Object.keys(current.answers).length > 0 ? change : null
  return change
}

// What changed in the plan on the last answer update, for the plan page to
// say once. Held in memory only: nothing about the plan goes into the browser
// history or outlives the tab.
let lastChange: PlanChange | null = null
export const peekChange = (): PlanChange | null => lastChange
export const clearChange = () => {
  lastChange = null
}

// ── 90-day check-up ──────────────────────────────────────────
export { CHECKUP_AFTER_DAYS }
const SNOOZE_DAYS = 7

/** Whether to offer the check-up: the plan was built or last checked at least
 *  90 days ago, and "Not now" was not said in the last week. */
export function checkupDue(store: Store, now: number = Date.now()): boolean {
  const since = Math.max(store.createdAt ?? 0, store.checkedAt ?? 0)
  if (!since || Object.keys(store.answers).length === 0) return false
  if (store.snoozedAt && now - store.snoozedAt < SNOOZE_DAYS * DAY_MS) return false
  return now - since >= CHECKUP_AFTER_DAYS * DAY_MS
}

export function markChecked(now: number = Date.now()) {
  const s = load()
  save({ ...s, checkedAt: now, snoozedAt: undefined }, now)
}

export function snoozeCheckup(now: number = Date.now()) {
  const s = load()
  save({ ...s, snoozedAt: now }, now)
}

// A check-up that was started and not finished: the answers changed so far,
// the question reached, and what was picked at each one. Kept like the
// answers-page draft, so leaving midway never throws the edits away. Cleared
// when the check-up is finished or everything is erased.
export interface CheckupDraft {
  answers: Answers
  step: number
  choice: Record<string, 'same' | 'changed'>
}

export function saveCheckupDraft(draft: CheckupDraft) {
  try {
    localStorage.setItem(
      CHECKUP_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, ...draft, answers: sanitizeAnswers(draft.answers) }),
    )
  } catch {
    // private mode etc., the check-up still works in-memory
  }
}

export function loadCheckupDraft(): CheckupDraft | null {
  try {
    const raw = localStorage.getItem(CHECKUP_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { version?: number; answers?: Answers; step?: unknown; choice?: unknown }
    if (parsed.version !== SCHEMA_VERSION) return null
    const choice: CheckupDraft['choice'] = {}
    if (parsed.choice && typeof parsed.choice === 'object') {
      for (const [k, v] of Object.entries(parsed.choice)) if (v === 'same' || v === 'changed') choice[k] = v
    }
    const step = typeof parsed.step === 'number' && parsed.step >= 0 ? Math.floor(parsed.step) : 0
    return { answers: sanitizeAnswers(parsed.answers ?? {}), step, choice }
  } catch {
    return null
  }
}

export function clearCheckupDraft() {
  try {
    localStorage.removeItem(CHECKUP_KEY)
  } catch {
    // ignore
  }
}

// ── "What if?" story ─────────────────────────────────────────
// Answers to the questions the story asks itself (the assessment does not ask
// about a screen lock). Local only, and wiped with everything else.
export function loadStory(): Record<string, string> {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORY_KEY) ?? '{}') as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    const lock = (parsed as Record<string, unknown>).screenLock
    return lock === 'yes' || lock === 'no' ? { screenLock: lock } : {}
  } catch {
    return {}
  }
}

export function saveStory(story: Record<string, string>) {
  try {
    localStorage.setItem(STORY_KEY, JSON.stringify(story))
  } catch {
    // private mode: the story still works for this visit
  }
}

export function clear() {
  lastChange = null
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
