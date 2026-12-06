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

import { SCHEMA_VERSION, clear, clearDraft, load, loadDraft, save, saveDraft } from './storage'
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
})

describe('assessment draft', () => {
  it('round-trips in-progress answers', () => {
    saveDraft({ pm: ['some'], email_mfa: ['app'] })
    expect(loadDraft()).toEqual({ pm: ['some'], email_mfa: ['app'] })
  })

  it('drops answers referencing unknown questions', () => {
    saveDraft({ pm: ['none'], bogus_question: ['x'] })
    const draft = loadDraft()
    expect(draft.pm).toEqual(['none'])
    expect(draft.bogus_question).toBeUndefined()
  })

  it('repairs contradictory multi-choice answers from older drafts', () => {
    saveDraft({ money_accounts: ['none', 'bank'] })
    expect(loadDraft().money_accounts).toEqual(['bank'])
    saveDraft({ money_accounts: ['bank', 'none'] })
    expect(loadDraft().money_accounts).toEqual(['none'])
  })

  it('rejects drafts from other schema versions', () => {
    storage.setItem(
      'risklantern.assessment.v1',
      JSON.stringify({ answers: { pm: ['none'] } }),
    )
    expect(loadDraft()).toEqual({})
  })

  it('clearDraft empties the draft but keeps the plan store', () => {
    save({ answers: { pm: ['none'] }, done: {} })
    saveDraft({ pm: ['some'] })
    clearDraft()
    expect(loadDraft()).toEqual({})
    expect(load().answers).toEqual({ pm: ['none'] })
  })

  it('clear removes the draft too', () => {
    saveDraft({ pm: ['some'] })
    clear()
    expect(loadDraft()).toEqual({})
  })

  it('carries an old hardware wallet answer over to "where is your crypto?"', () => {
    saveDraft({ crypto_holdings: ['small'], hww: ['yes'] })
    expect(loadDraft()).toEqual({ crypto_holdings: ['small'], crypto_where: ['cold'] })
    // "No" never said whether it was an exchange or an app, so it is asked again.
    saveDraft({ crypto_holdings: ['small'], hww: ['no'] })
    expect(loadDraft()).toEqual({ crypto_holdings: ['small'] })
  })

  it('erase can be undone: a snapshot puts back the plan, the progress and the drafts', async () => {
    const { snapshot, restore, saveAnswersDraft, loadAnswersDraft } = await import('./storage')
    save({ answers: { pm: ['none'] }, done: { 'password-manager': true } })
    saveDraft({ pm: ['some'] })
    saveAnswersDraft({ pm: ['all'] })
    const snap = snapshot()
    clear()
    expect(load().answers).toEqual({})
    expect(loadAnswersDraft()).toBeNull()
    restore(snap)
    expect(load().answers).toEqual({ pm: ['none'] })
    expect(load().done).toEqual({ 'password-manager': true })
    expect(loadDraft()).toEqual({ pm: ['some'] })
    expect(loadAnswersDraft()).toEqual({ pm: ['all'] })
  })

  it('keeps unsaved edits from the answers page apart from the saved plan', async () => {
    const { saveAnswersDraft, loadAnswersDraft, clearAnswersDraft } = await import('./storage')
    save({ answers: { pm: ['none'] }, done: {} })
    expect(loadAnswersDraft()).toBeNull()
    saveAnswersDraft({ pm: ['all'] })
    expect(loadAnswersDraft()).toEqual({ pm: ['all'] })
    expect(load().answers).toEqual({ pm: ['none'] })
    clearAnswersDraft()
    expect(loadAnswersDraft()).toBeNull()
  })
})
