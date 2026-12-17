import { toggleTheme, useTheme } from '../lib/theme'
import { Icon } from './Icon'

/** Compact 44px light/dark toggle that persists locally and respects system default. */
export function ThemeToggle() {
  const theme = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-btn"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Icon name={isDark ? 'sun' : 'moon'} className="icon-sm" />
    </button>
  )
}
