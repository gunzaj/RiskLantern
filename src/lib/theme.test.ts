// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { getResolvedTheme, initTheme, setTheme, toggleTheme } from './theme'

afterEach(() => {
  localStorage.clear()
})

describe('theme (light-mode only)', () => {
  it('always enforces light mode regardless of saved preference or toggles', () => {
    localStorage.setItem('risklantern.theme', 'dark')
    initTheme()
    expect(getResolvedTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(localStorage.getItem('risklantern.theme')).toBe('light')

    setTheme('dark')
    expect(getResolvedTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    toggleTheme()
    expect(getResolvedTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })
})
