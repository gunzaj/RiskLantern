import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Logo({ className = 'h-8 w-8', live = false }: { className?: string; live?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className}${live ? ' lantern-live' : ''}`} aria-hidden="true">
      <path
        d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17"
        fill="none"
        stroke="#d97706"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="16" y="15" width="32" height="7" rx="3.5" fill="#f59e0b" />
      <circle className="lamp-glow" cx="32" cy="39" r="14" fill="#fbbf24" opacity="0.4" />
      <path
        d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="2.5"
      />
      <path
        className="flame-o"
        d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z"
        fill="#fb923c"
      />
      <path
        className="flame-i"
        d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z"
        fill="#fde047"
      />
      <rect x="18" y="52.5" width="28" height="6" rx="3" fill="#f59e0b" />
    </svg>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-paper border border-transparent hover:border-ink hover:bg-ink/90 focus-visible:outline-ink',
  secondary:
    'bg-surface text-ink border border-stone-300/70 hover:border-stone-500 focus-visible:outline-stone-400',
  ghost: 'text-muted hover:text-ink hover:bg-surface/60 focus-visible:outline-stone-400',
}

function buttonClass(variant: ButtonVariant, className: string): string {
  return `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_STYLES[variant]} ${className}`
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
}: {
  children: ReactNode
  onClick?: () => void
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={buttonClass(variant, className)}>
      {children}
    </button>
  )
}

// A router link styled as a button. Use instead of wrapping <Button> in
// <Link>, which nests interactive elements and adds a second tab stop.
export function ButtonLink({
  children,
  to,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode
  to: string
  variant?: ButtonVariant
  className?: string
}) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
    </Link>
  )
}

