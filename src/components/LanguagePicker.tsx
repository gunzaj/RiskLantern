import { LOCALES, isLocale, setLocale, useT } from '../i18n'
import { Icon } from './Icon'

/** Language switcher. A native <select> laid invisibly over a small label, so
 *  it keeps the platform picker, keyboard and screen reader behaviour while the
 *  header stays compact: the code ("DE") on phones, the name on wider screens. */
export function LanguagePicker({ className = '', full = false }: { className?: string; full?: boolean }) {
  const { t, locale } = useT()
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0]
  return (
    <label className={`link no-print relative focus-within:text-ink ${className}`}>
      <Icon name="globe" className="icon-sm" />
      <span aria-hidden="true">
        {full ? (
          current.name
        ) : (
          <>
            <span className="sm:hidden">{current.code.toUpperCase()}</span>
            <span className="hidden sm:inline">{current.name}</span>
          </>
        )}
      </span>
      <select
        value={locale}
        aria-label={t('lang.label')}
        onChange={(e) => {
          if (isLocale(e.target.value)) void setLocale(e.target.value)
        }}
        className="lang-select absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
