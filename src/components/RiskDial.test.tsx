// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { RiskDial } from './RiskDial'

const LEVELS = ['Default', 'Elevated', 'Targeted'] as const
const SUMMARIES = ['Summary zero.', 'Summary one.', 'Summary two.'] as const

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] })
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const settle = () => act(() => void vi.advanceTimersByTime(1000))

describe('RiskDial', () => {
  it('starts on the computed tier', () => {
    render(<RiskDial tier={1} levels={LEVELS} summaries={SUMMARIES} />)
    const s = screen.getByRole('slider')
    expect(s.getAttribute('aria-valuenow')).toBe('1')
    expect(s.getAttribute('aria-valuetext')).toBe('Elevated, 2 of 3')
    expect(screen.getByText(/This is your result\./)).toBeTruthy()
  })

  it('arrow keys explore other levels and Back to mine restores', () => {
    render(<RiskDial tier={1} levels={LEVELS} summaries={SUMMARIES} />)
    const s = screen.getByRole('slider')
    fireEvent.keyDown(s, { key: 'ArrowRight' })
    settle()
    expect(s.getAttribute('aria-valuetext')).toBe('Targeted, 3 of 3')
    expect(screen.getByText(/Exploring/).textContent).toContain('Your result stays Elevated')
    fireEvent.click(screen.getByText('Back to mine'))
    settle()
    expect(s.getAttribute('aria-valuenow')).toBe('1')
    expect(screen.getByText(/This is your result\./)).toBeTruthy()
  })

  it('clamps at the ends', () => {
    render(<RiskDial tier={0} levels={LEVELS} summaries={SUMMARIES} />)
    const s = screen.getByRole('slider')
    fireEvent.keyDown(s, { key: 'ArrowLeft' })
    settle()
    expect(s.getAttribute('aria-valuenow')).toBe('0')
  })
})
