import { useSyncExternalStore } from 'react'

export type ThemeChoice = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const THEME_KEY = 'risklantern.theme'
const listeners = new Set<() => void>()
let choice: ThemeChoice = 'system'

function systemTheme(): ResolvedTheme {
  if (typeof matchMedia !== 'function') return 'light'
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getResolvedTheme(): ResolvedTheme {
  return choice === 'system' ? systemTheme() : choice
}

function applyTheme(next: ThemeChoice) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (next === 'system') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', next)
}

export function initTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') choice = saved
  } catch {
    // private mode: stay on system
  }
  applyTheme(choice)
}

export function setTheme(next: ThemeChoice) {
  choice = next
  applyTheme(next)
  try {
    if (next === 'system') localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, next)
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn())
}

export function toggleTheme() {
  setTheme(getResolvedTheme() === 'dark' ? 'light' : 'dark')
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null
  const onChange = () => {
    if (choice === 'system') fn()
  }
  mq?.addEventListener?.('change', onChange)
  return () => {
    listeners.delete(fn)
    mq?.removeEventListener?.('change', onChange)
  }
}

export function useTheme(): ResolvedTheme {
  return useSyncExternalStore(subscribe, getResolvedTheme, () => 'light')
}
