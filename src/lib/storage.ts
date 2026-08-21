import type { Answers } from './types'

const KEY = 'risklantern.v1'

interface Store {
  answers: Answers
  done: Record<string, boolean>
}

export function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Store
  } catch {
    // corrupted or unavailable storage — start fresh
  }
  return { answers: {}, done: {} }
}

export function save(store: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
  } catch {
    // private mode etc. — app still works in-memory
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
