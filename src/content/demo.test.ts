import { describe, expect, it } from 'vitest'
import { DEMO_ANSWERS } from './demo'
import { buildPlan } from '../lib/engine'

describe('sample plan preview', () => {
  it('builds a valid, showcase-worthy plan from the demo answers', () => {
    const plan = buildPlan(DEMO_ANSWERS)
    expect(plan.actions.length).toBeGreaterThan(0)
    expect(plan.actions.reduce((s, a) => s + a.points, 0)).toBe(1000)
    const ids = plan.actions.map((a) => a.id)
    expect(ids).toContain('money-mfa')
    expect(ids).toContain('device-backup')
    expect(plan.personas).toContain('Investor')
  })
})
