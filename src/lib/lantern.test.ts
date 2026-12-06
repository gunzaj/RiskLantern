import { describe, expect, it } from 'vitest'
import { litShare, visualLit } from './lantern'

describe('lantern', () => {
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
})
