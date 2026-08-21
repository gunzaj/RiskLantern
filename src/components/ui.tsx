import type { ReactNode } from 'react'
import { THREATS } from '../content/threats'

export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 10c-7.7 0-14 6.3-14 14v4h7v-4a7 7 0 1 1 14 0v4h7v-4c0-7.7-6.3-14-14-14z" fill="#f59e0b" />
      <path
        d="M21 30h22l-2.7 19.5a4.5 4.5 0 0 1-4.5 3.9h-7.6a4.5 4.5 0 0 1-4.5-3.9L21 30z"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="2.5"
      />
      <circle cx="32" cy="40" r="5" fill="#f59e0b" />
    </svg>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-stone-200/80 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  )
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
  variant?: 'primary' | 'secondary' | 'ghost'
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}) {
  const styles = {
    primary:
      'bg-lantern-500 text-white hover:bg-lantern-600 shadow-sm shadow-lantern-500/30 focus-visible:outline-lantern-600',
    secondary:
      'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50 focus-visible:outline-stone-400',
    ghost: 'text-stone-500 hover:text-stone-800 hover:bg-stone-100 focus-visible:outline-stone-400',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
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
    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
      {meta.emoji} {meta.label}
    </span>
  )
}

export function ThreatChip({ id }: { id: string }) {
  const threat = THREATS.find((t) => t.id === id)
  if (!threat) return null
  return (
    <span className="inline-flex items-center rounded-full bg-lantern-50 px-2.5 py-0.5 text-xs font-medium text-lantern-700 ring-1 ring-inset ring-lantern-200">
      defends against: {threat.name.toLowerCase()}
    </span>
  )
}

export function EffortDots({ effort }: { effort: number }) {
  return (
    <span className="inline-flex items-center gap-1" title={`Effort: ${effort}/3`}>
      <span className="text-xs text-stone-400">effort</span>
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i <= effort ? 'bg-sage-500' : 'bg-stone-200'}`}
        />
      ))}
    </span>
  )
}

export function RiskBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="flex items-center gap-2">
      <span className="w-16 shrink-0 text-xs text-stone-400">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-lantern-400"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
