import { beforeEach, describe, expect, it } from 'vitest'

function fakeStorage() {
  let data: Record<string, string> = {}
  let store = {
    get length() {
      return Object.keys(data).length
    },
    clear: () => {
      data = {}
    },
    getItem: (k: string) => (k in data ? data[k] : null),
    key: (i: number) => Object.keys(data)[i] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = String(v)
    },
    removeItem: (k: string) => {
      delete data[k]
    },
    _dump: () => data,
    _reset: () => {
      data = {}
    },
  }
  return store satisfies Storage & { _dump: () => Record<string, string>; _reset: () => void }
}

const storage = fakeStorage()
;(globalThis as { localStorage?: unknown }).localStorage = storage

import { SCHEMA_VERSION, clear, load, save, saveAnswers } from './storage'
import type { Answers } from './types'

beforeEach(() => {
  storage._reset()
})

describe('storage', () => {
  it('round-trips answers and done with a schema version', () => {
    const answers: Answers = { pm: ['none'] }
    const done = { 'password-manager': true }
    save({ answers, done })
    const loaded = load()
    expect(loaded.version).toBe(SCHEMA_VERSION)
    expect(loaded.answers).toEqual(answers)
    expect(loaded.done).toEqual(done)
  })

  it('rejects stores written by older schema versions', () => {
    // v1 format had no version field
    storage.setItem(
      'risklantern.v1',
      JSON.stringify({ answers: { pm: ['none'] }, done: {} }),
    )
    const loaded = load()
    expect(loaded.answers).toEqual({})
    expect(loaded.done).toEqual({})
  })

  it('drops stale done keys that no longer match any action', () => {
    save({
      answers: {},
      done: { 'password-manager': true, 'deleted-action': true },
    })
    const loaded = load()
    expect(loaded.done['password-manager']).toBe(true)
    expect(loaded.done['deleted-action']).toBeUndefined()
  })

  it('keeps valid subtask keys and drops invalid ones', () => {
    save({
      answers: {},
      done: { 'password-manager:0': true, 'password-manager:99': true },
    })
    const loaded = load()
    expect(loaded.done['password-manager:0']).toBe(true)
    expect(loaded.done['password-manager:99']).toBeUndefined()
  })

  it('drops answers referencing unknown questions or options', () => {
    const loaded = load()
    expect(loaded.answers).toEqual({})
    save({
      answers: { pm: ['none'], bogus_question: ['x'] },
      done: {},
    })
    const reloaded = load()
    expect(reloaded.answers.pm).toEqual(['none'])
    expect(reloaded.answers.bogus_question).toBeUndefined()
  })

  it('returns a fresh store on corrupted JSON', () => {
    storage.setItem('risklantern.v1', '{not json')
    const loaded = load()
    expect(loaded.answers).toEqual({})
    expect(loaded.version).toBe(SCHEMA_VERSION)
  })

  it('clear removes everything', () => {
    save({ answers: { pm: ['none'] }, done: {} })
    clear()
    expect(load().answers).toEqual({})
  })

  it('saveAnswers updates answers and keeps progress', () => {
    save({ answers: { pm: ['none'] }, done: { 'password-manager': true } })
    saveAnswers({ pm: ['some'] })
    expect(load()).toEqual({
      version: SCHEMA_VERSION,
      answers: { pm: ['some'] },
      done: { 'password-manager': true },
    })
  })
})
