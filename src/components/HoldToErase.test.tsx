// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { HoldToErase } from './HoldToErase'

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] })
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  document.getElementById('toast')?.remove()
  document.getElementById('fx')?.remove()
})

const advance = (ms: number) => act(() => void vi.advanceTimersByTime(ms))

describe('HoldToErase', () => {
  it('confirms after a full hold', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    const b = screen.getByRole('button')
    fireEvent.pointerDown(b)
    advance(1000)
    expect(onConfirm).not.toHaveBeenCalled()
    advance(2000)
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('asks first on a tap, with focus on the safe answer', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    const b = screen.getByRole('button')
    fireEvent.pointerDown(b)
    advance(200)
    fireEvent.pointerUp(b)
    fireEvent.click(b)
    advance(3000)
    expect(onConfirm).not.toHaveBeenCalled()
    const dialog = screen.getByRole('alertdialog', { name: 'Erase everything from this browser?' })
    expect(dialog).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Keep my plan' }))
    fireEvent.click(screen.getByRole('button', { name: 'Keep my plan' }))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('erases from the dialog, so nobody has to hold a button', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    // A bare click is what voice control, switch control and screen readers send.
    fireEvent.click(screen.getByRole('button'))
    const dialog = screen.getByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Erase everything' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('does not erase when a long press is let go early', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    const b = screen.getByRole('button')
    fireEvent.pointerDown(b)
    advance(800)
    fireEvent.pointerUp(b)
    fireEvent.click(b)
    advance(3000)
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })

  it('works with a held Space key and describes itself', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    const b = screen.getByRole('button')
    expect(b.getAttribute('aria-describedby')).toBeTruthy()
    fireEvent.keyDown(b, { key: ' ' })
    advance(3000)
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })
})
