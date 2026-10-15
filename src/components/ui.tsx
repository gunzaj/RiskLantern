import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { THREATS } from '../content/threats'
import type { ActionBadge } from '../lib/types'

export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17"
        fill="none"
        stroke="#d97706"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="16" y="15" width="32" height="7" rx="3.5" fill="#f59e0b" />
      <circle cx="32" cy="39" r="14" fill="#fbbf24" opacity="0.4" />
      <path
        d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="2.5"
      />
      <path
        d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z"
        fill="#fb923c"
      />
      <path
        d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z"
        fill="#fde047"
      />
      <rect x="18" y="52.5" width="28" height="6" rx="3" fill="#f59e0b" />
    </svg>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-ink/10 bg-white ${className}`}>
      {children}
    </div>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-paper border border-transparent hover:border-ink hover:bg-black focus-visible:outline-ink',
  secondary:
    'bg-white text-ink border border-stone-300/70 hover:border-stone-500 focus-visible:outline-stone-400',
  ghost: 'text-smoke hover:text-ink hover:bg-white/60 focus-visible:outline-stone-400',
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

const CATEGORY_META = {
  accounts: { label: 'Accounts', emoji: '📧' },
  devices: { label: 'Devices', emoji: '📱' },
  crypto: { label: 'Self-custody', emoji: '🔑' },
  opsec: { label: 'Low profile', emoji: '🕶️' },
} as const

export function CategoryBadge({ category }: { category: keyof typeof CATEGORY_META }) {
  const meta = CATEGORY_META[category]
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 font-data text-xs font-medium text-smoke">
      <span aria-hidden="true">{meta.emoji}</span> {meta.label}
    </span>
  )
}

export const BADGE_META = {
  'do-first': { label: 'Do this first', cls: 'bg-lantern-400 text-ink' },
  'best-value': { label: 'Best bang for buck', cls: 'bg-lantern-50 text-lantern-700 ring-1 ring-inset ring-lantern-200' },
  'biggest-shield': { label: 'Biggest shield', cls: 'bg-night text-[#efe9e1]' },
  easiest: { label: 'Easiest win', cls: 'bg-sage-100 text-sage-700' },
} as const satisfies Record<ActionBadge, { label: string; cls: string }>

export function Badges({ badges }: { badges: ActionBadge[] }) {
  if (badges.length === 0) return null
  return (
    <>
      {badges.map((b) => (
        <span
          key={b}
          title={BADGE_META[b].label}
          className={`rounded-full px-2.5 py-0.5 font-data text-xs font-semibold ${BADGE_META[b].cls}`}
        >
          {BADGE_META[b].label}
        </span>
      ))}
    </>
  )
}

export function ThreatChip({ id }: { id: string }) {
  const threat = THREATS.find((t) => t.id === id)
  if (!threat) return null
  return (
    <span className="inline-flex items-center rounded-full bg-lantern-50 px-2.5 py-0.5 font-data text-xs font-medium text-lantern-700 ring-1 ring-inset ring-lantern-200">
      defends against: {threat.name.toLowerCase()}
    </span>
  )
}
