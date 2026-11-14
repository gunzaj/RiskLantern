import { LOCALES, isLocale, setLocale, useT } from '../i18n'

/** Language switcher. A native <select> laid invisibly over a small label, so
 *  it keeps the platform picker, keyboard and screen reader behaviour while the
 *  header stays compact: the code ("DE") on phones, the name on wider screens. */
export function LanguagePicker({ className = '' }: { className?: string }) {
  const { t, locale } = useT()
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0]
  return (
    <label
      className={`no-print relative inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted transition-colors focus-within:text-ink hover:text-ink ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z" />
      </svg>
      <span aria-hidden="true">
        <span className="sm:hidden">{current.code.toUpperCase()}</span>
        <span className="hidden sm:inline">{current.name}</span>
      </span>
      <select
        value={locale}
        aria-label={t('lang.label')}
        onChange={(e) => {
          if (isLocale(e.target.value)) void setLocale(e.target.value)
        }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {LOCALES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </label>
  )
}
