// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { getResolvedTheme, initTheme, setTheme, toggleTheme } from './theme'

afterEach(() => {
  setTheme('system')
  localStorage.clear()
})

describe('theme', () => {
  it('persists explicit light/dark choices and updates documentElement data-theme', () => {
    setTheme('dark')
    expect(getResolvedTheme()).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(localStorage.getItem('risklantern.theme')).toBe('dark')

    toggleTheme()
    expect(getResolvedTheme()).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(localStorage.getItem('risklantern.theme')).toBe('light')
  })

  it('restores a saved theme on initTheme()', () => {
    localStorage.setItem('risklantern.theme', 'dark')
    initTheme()
    expect(getResolvedTheme()).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})
