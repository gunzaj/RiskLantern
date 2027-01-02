import { useId, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { useT } from '../i18n'

/** The lantern mark, always lit. Colours come from the lamp tokens. */
export function Logo({ className = 'h-8 w-8', live = false }: { className?: string; live?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={`logo ${className}${live ? ' lantern-live' : ''}`} aria-hidden="true">
      <path className="logo-handle" d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" strokeWidth="4" strokeLinecap="round" />
      <rect className="logo-metal" x="16" y="15" width="32" height="7" rx="3.5" />
      <circle className="logo-glow lamp-glow" cx="32" cy="39" r="14" />
      <path
        className="logo-glass"
        d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z"
        strokeWidth="2.5"
      />
      <path
        className="logo-flame flame-o"
        d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z"
      />
      <path
        className="logo-core flame-i"
        d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z"
      />
      <rect className="logo-metal" x="18" y="52.5" width="28" height="6" rx="3" />
    </svg>
  )
}

/** Logo and word mark, linking home. `compact` drops the word on phones. */
export function Brand({ compact = false }: { compact?: boolean }) {
  const { t } = useT()
  return (
    <Link to="/" className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5" aria-label={t('brand.home')}>
      <Logo className="h-6 w-6" />
      <span className={`wordmark${compact ? ' max-sm:hidden' : ''}`}>
        risk<span>lantern</span>
      </span>
    </Link>
  )
}

/** The one urgent case, reachable from every header. Short label on phones (or when compact). */
export function HelpLink({ compact = false }: { compact?: boolean }) {
  const { t } = useT()
  return (
    <Link to="/help" className="link link-harm" aria-label={t('help.link')}>
      <Icon name="lifebuoy" className="icon-sm" />
      {compact ? (
        <span>{t('help.linkShort')}</span>
      ) : (
        <>
          <span className="min-[480px]:hidden">{t('help.linkShort')}</span>
          <span className="max-[479px]:hidden">{t('help.link')}</span>
        </>
      )}
    </Link>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent'

const buttonClass = (variant: ButtonVariant, className: string) => `btn btn-${variant} ${className}`

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}: {
  children: ReactNode
  onClick?: () => void
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
} & { [key: `data-${string}`]: string }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  )
}

// A router link styled as a button. Use instead of wrapping <Button> in
// <Link>, which nests interactive elements and adds a second tab stop.
export function ButtonLink({
  children,
  to,
  state,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode
  to: string
  state?: unknown
  variant?: ButtonVariant
  className?: string
}) {
  return (
    <Link to={to} state={state} className={buttonClass(variant, className)}>
      {children}
    </Link>
  )
}

/** A disclosure. The chevron points right when closed and down when open. */
export function Fold({
  summary,
  children,
  className = '',
  id,
  open,
}: {
  summary: ReactNode
  children: ReactNode
  className?: string
  id?: string
  /** Start opened. The reader can still close it. */
  open?: boolean
}) {
  return (
    <details id={id} className={`fold ${className}`} open={open || undefined}>
      <summary>
        <span className="min-w-0 flex-1">{summary}</span>
        <Icon name="chevronRight" className="fold-chevron" />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}

/** A task tag ("Foundation") that explains itself on tap or focus, with no
 *  hover needed. The meaning sits right under the tag. */
export function TagHint({ label, hint, className = '' }: { label: string; hint: string; className?: string }) {
  const [open, setOpen] = useState(false)
  // A tap focuses the button (which opens the hint) and then clicks it. This
  // remembers the state from before the tap, so one tap opens and the next closes.
  const wasOpen = useRef(false)
  const id = useId()
  return (
    <span className={`tag-hint ${className}`}>
      <button
        type="button"
        className="tag"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onPointerDown={() => {
          wasOpen.current = open
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') wasOpen.current = open
          if (e.key === 'Escape' && open) {
            e.preventDefault()
            setOpen(false)
          }
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(!wasOpen.current)}
      >
        {label}
        <Icon name="info" className="icon-sm" />
      </button>
      {open && (
        <span role="tooltip" id={id} className="tag-pop">
          {hint}
        </span>
      )}
    </span>
  )
}
