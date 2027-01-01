export type ThemeChoice = 'light'
export type ResolvedTheme = 'light'

const KEY = 'risklantern.theme'

function applyLight() {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', 'light')
  document.documentElement.style.colorScheme = 'light'
}

export function getThemeChoice(): ThemeChoice {
  return 'light'
}

export function getResolvedTheme(): ResolvedTheme {
  return 'light'
}

export function initTheme() {
  applyLight()
  try {
    localStorage.setItem(KEY, 'light')
  } catch {
    // ignore storage errors
  }
}

export function setTheme(_next?: string) {
  initTheme()
}

export function toggleTheme() {
  initTheme()
}

export function useTheme(): ResolvedTheme {
  return 'light'
}
