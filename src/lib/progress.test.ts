import { describe, expect, it } from 'vitest'
import {
  coveredThreats,
  earnedPoints,
  isActionDone,
  scoreUnlockThreshold,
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

describe('scoreUnlockThreshold', () => {
  it('unlocks after five actions, or all of them for shorter plans', () => {
    expect(scoreUnlockThreshold(Array(12).fill(withSubs))).toBe(5)
    expect(scoreUnlockThreshold([withSubs, noSubs])).toBe(2)
  })
})
