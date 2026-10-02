import { describe, expect, it } from 'vitest'
import { pickStarter } from './starter'
import type { PlannedAction } from './types'

function action(
  id: string,
  milestone: PlannedAction['milestone'],
  badges: PlannedAction['badges'] = [],
  minutes = 10,
): PlannedAction {
  return {
    id,
    title: id,
    category: 'accounts',
    threats: ['phishing'],
    effort: 1,
    reduction: 0.5,
    time: '~10 minutes',
    minutes,
    why: 'why',
    steps: ['step'],
    milestone,
    points: 50,
    badges,
  }
}

describe('pickStarter', () => {
  it('prefers the earliest milestone over a higher-priority badge later', () => {
    const actions = [
      action('password-manager', 'later', ['best-value'], 90),
      action('mfa-email', 'today', ['do-first'], 10),
    ]
    expect(pickStarter(actions, {})?.id).toBe('mfa-email')
  })

  it('never points at the bottom of the page when early work remains', () => {
    const actions = [
      action('a', 'later', ['do-first', 'best-value'], 120),
      action('b', 'later', ['easiest'], 60),
      action('c', 'week', [], 30),
      action('d', 'today', [], 10),
    ]
    expect(pickStarter(actions, {})?.id).toBe('d')
  })

  it('prefers badged actions within the earliest bucket', () => {
    const actions = [
      action('plain', 'today', [], 5),
      action('star', 'today', ['easiest'], 10),
    ]
    expect(pickStarter(actions, {})?.id).toBe('star')
  })

  it('moves to the next bucket once the earliest is done', () => {
    const actions = [
      action('quick', 'today', ['easiest'], 10),
      action('next', 'week', ['best-value'], 30),
    ]
    expect(pickStarter(actions, { quick: true })?.id).toBe('next')
  })

  it('returns undefined when everything is done', () => {
    const actions = [action('only', 'today', ['easiest'], 10)]
    expect(pickStarter(actions, { only: true })).toBeUndefined()
  })

  it('skips tasks whose requirements are unfinished', () => {
    const req = action('backup-fix', 'week', ['do-first'], 45)
    const blocked = {
      ...action('test-recovery', 'week', ['best-value'], 60),
      requires: ['backup-fix'],
    }
    const actions = [blocked, req]
    // Points at the requirement, not the blocked task.
    expect(pickStarter(actions, {})?.id).toBe('backup-fix')
    expect(pickStarter(actions, { 'backup-fix': true })?.id).toBe('test-recovery')
  })
})
