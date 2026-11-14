import { describe, expect, it } from 'vitest'
import { LANTERN_STAGES, litShare, nextStageHint, stageIndex, visualLit } from './lantern'

describe('lantern', () => {
  it('maps share to stages', () => {
    expect(LANTERN_STAGES[stageIndex(0)].id).toBe('unlit')
    expect(LANTERN_STAGES[stageIndex(0.05)].id).toBe('ember')
    expect(LANTERN_STAGES[stageIndex(0.25)].id).toBe('flickering')
    expect(LANTERN_STAGES[stageIndex(0.99)].id).toBe('radiant')
    expect(LANTERN_STAGES[stageIndex(1)].id).toBe('full')
  })

  it('clamps the share and survives a zero max', () => {
    expect(litShare(50, 0)).toBe(0)
    expect(litShare(2000, 1000)).toBe(1)
    expect(litShare(-5, 1000)).toBe(0)
  })

  it('lights early points more than linearly, and keeps the ends fixed', () => {
    expect(visualLit(0)).toBe(0)
    expect(visualLit(1)).toBe(1)
    expect(visualLit(0.1)).toBeGreaterThan(0.1)
    expect(visualLit(0.5)).toBeGreaterThan(visualLit(0.25))
  })

  it('reports points to the next stage', () => {
    expect(nextStageHint(0, 1000)).toEqual({ id: 'flickering', points: 250 })
    expect(nextStageHint(240, 1000)).toEqual({ id: 'flickering', points: 10 })
    expect(nextStageHint(1000, 1000)).toBeNull()
  })
})
