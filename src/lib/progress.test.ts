import { describe, expect, it } from 'vitest'
import {
  coveredThreats,
  threatStatus,
  earnedPoints,
  isActionDone,
  setActionDone,
  setSubtaskDone,
  subtaskKey,
  subtaskProgress,
} from './progress'
import type { PlanResult, PlannedAction } from '../lib/types'

const withSubs: PlannedAction = {
  id: 'demo',
  title: 'Demo',
  category: 'accounts',
  threats: ['phishing'],
  effort: 1,
  reduction: 0.5,
  time: '~5 minutes',
  minutes: 5,
  why: 'w',
  steps: ['s1'],
  subtasks: ['one', 'two', 'three'],
  points: 50,
  milestone: 'today',
  badges: [],
}

const noSubs: PlannedAction = { ...withSubs, id: 'plain', subtasks: undefined }

describe('subtaskKey / subtaskProgress', () => {
  it('builds id:index keys', () => {
    expect(subtaskKey('demo', 2)).toBe('demo:2')
  })

  it('counts completed subtasks', () => {
    const done = { 'demo:0': true, 'demo:2': true }
    expect(subtaskProgress(withSubs, done)).toEqual({ completed: 2, total: 3 })
  })
})

describe('isActionDone', () => {
  it('requires all subtasks for actions that have them', () => {
    const partial = { 'demo:0': true, 'demo:1': true, demo: true }
    expect(isActionDone(withSubs, partial)).toBe(false)
    expect(isActionDone(withSubs, { ...partial, 'demo:2': true })).toBe(true)
  })

  it('falls back to the plain flag without subtasks', () => {
    expect(isActionDone(noSubs, {})).toBe(false)
    expect(isActionDone(noSubs, { plain: true })).toBe(true)
  })
})

describe('setSubtaskDone', () => {
  it('auto-completes the action when the last subtask is checked', () => {
    let done: Record<string, boolean> = {}
    done = setSubtaskDone(withSubs, done, 0, true)
    done = setSubtaskDone(withSubs, done, 1, true)
    expect(done.demo).toBeUndefined()
    done = setSubtaskDone(withSubs, done, 2, true)
    expect(done.demo).toBe(true)
    expect(isActionDone(withSubs, done)).toBe(true)
  })

  it('unchecking one subtask un-completes the action', () => {
    let done: Record<string, boolean> = {}
    ;[0, 1, 2].forEach((i) => (done = setSubtaskDone(withSubs, done, i, true)))
    expect(done.demo).toBe(true)
    done = setSubtaskDone(withSubs, done, 1, false)
    expect(done.demo).toBeUndefined()
  })
})

describe('setActionDone', () => {
  it('checking a subtasked action checks every subtask', () => {
    const done = setActionDone(withSubs, {}, true)
    expect(done.demo).toBe(true)
    expect(subtaskProgress(withSubs, done)).toEqual({ completed: 3, total: 3 })
  })

  it('unchecking clears the action and its subtasks', () => {
    const full = setActionDone(withSubs, {}, true)
    const cleared = setActionDone(withSubs, full, false)
    expect(cleared.demo).toBeUndefined()
    expect(subtaskProgress(withSubs, cleared).completed).toBe(0)
  })

  it('toggles the plain flag without subtasks', () => {
    const on = setActionDone(noSubs, {}, true)
    expect(on.plain).toBe(true)
    expect(setActionDone(noSubs, on, false).plain).toBeUndefined()
  })
})

describe('earnedPoints', () => {
  it('only counts actions that are fully complete', () => {
    const partial = { 'demo:0': true, 'demo:1': true, 'demo:2': true, plain: true }
    expect(earnedPoints([withSubs, noSubs], partial)).toBe(100)
  })

  it('ignores an action whose subtasks are incomplete even if flagged', () => {
    const done = { demo: true, 'demo:0': true, 'demo:1': true }
    expect(earnedPoints([withSubs], done)).toBe(0)
  })
})

describe('coveredThreats', () => {
  const actionA: PlannedAction = { ...noSubs, id: 'a', threats: ['phishing'], points: 50 }
  const actionB: PlannedAction = { ...withSubs, id: 'b', threats: ['phishing'], points: 50 }

  const plan: PlanResult = {
    tier: 0,
    tierName: '',
    tierSummary: '',
    personas: [],
    worries: [],
    covered: [],
    skipped: [],
    moreCount: 0,
  extras: [],
  protections: [],
  skipAdvice: [],
  reveal: { kind: 'top', risk: '' },
  seedFollowUp: false,
  noStep: {},
      urgentActions: [],
    threats: [
      {
        threat: {
          id: 'phishing',
          name: 'Phishing',
          blurb: '',
          likelihood: () => 0,
          impact: () => 0,
        },
        likelihood: 0,
        impact: 0,
        score: 0,
      },
    ],
    actions: [actionA, actionB],
  }

  it('marks a threat covered only when every defender is done', () => {
    expect(coveredThreats(plan, { a: true, 'b:0': true, 'b:1': true, 'b:2': true })).toEqual({
      phishing: true,
    })
    expect(coveredThreats(plan, { a: true, 'b:0': true })).toEqual({ phishing: false })
  })

  it('does not mark a threat with no defenders', () => {
    const noDefenders: PlanResult = { ...plan, actions: [] }
    expect(coveredThreats(noDefenders, {})).toEqual({ phishing: false })
  })
})

describe('threatStatus', () => {
  const a: PlannedAction = { ...noSubs, id: 'a', threats: ['phishing'], points: 50 }
  const b: PlannedAction = { ...noSubs, id: 'b', threats: ['phishing'], points: 50 }
  const base: PlanResult = {
    tier: 0,
    tierName: '',
    tierSummary: '',
    personas: [],
    worries: [],
    covered: [],
    skipped: [],
    moreCount: 0,
    extras: [],
    protections: [],
    skipAdvice: [],
    reveal: { kind: 'top', risk: '' },
    seedFollowUp: false,
    noStep: {},
    urgentActions: [],
    threats: [],
    actions: [a, b],
  }
  const habit = { id: 'pm' as const, inPlace: true, threats: ['phishing'] }

  it('needs work while no habit is in place and no linked task is done', () => {
    expect(threatStatus(base, 'phishing', {}).status).toBe('needs-work')
  })

  it('is partly covered once a task is done or a habit is in place, with steps remaining', () => {
    expect(threatStatus(base, 'phishing', { a: true }).status).toBe('partly')
    expect(threatStatus({ ...base, protections: [habit] }, 'phishing', {}).status).toBe('partly')
  })

  it('is covered when no steps remain and something protects', () => {
    expect(threatStatus(base, 'phishing', { a: true, b: true }).status).toBe('covered')
    expect(threatStatus({ ...base, actions: [], protections: [habit] }, 'phishing', {}).status).toBe('covered')
  })

  it('says no step is needed when nothing fits and nothing is in place', () => {
    expect(threatStatus({ ...base, actions: [] }, 'phishing', {}).status).toBe('no-step')
    // A habit that is not in place does not count.
    expect(
      threatStatus({ ...base, actions: [], protections: [{ ...habit, inPlace: false }] }, 'phishing', {}).status,
    ).toBe('no-step')
  })
})
