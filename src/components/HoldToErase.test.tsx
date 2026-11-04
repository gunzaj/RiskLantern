// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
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

  it('does nothing on a quick release', () => {
    const onConfirm = vi.fn()
    render(<HoldToErase onConfirm={onConfirm} />)
    const b = screen.getByRole('button')
    fireEvent.pointerDown(b)
    advance(300)
    fireEvent.pointerUp(b)
    advance(3000)
    expect(onConfirm).not.toHaveBeenCalled()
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
