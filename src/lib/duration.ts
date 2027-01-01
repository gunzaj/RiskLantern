import type { Locale } from '../i18n'

/** A rough total in words: "45 minutes", "5 hours", "1.5 hours". Minutes are
 *  rounded to five, hours to the half, because it sits after "about". */
export function formatDuration(minutes: number, locale: Locale): string {
  const unit = (value: number, name: 'minute' | 'hour') =>
    new Intl.NumberFormat(locale, { style: 'unit', unit: name, unitDisplay: 'long', maximumFractionDigits: 1 }).format(
      value,
    )
  if (minutes <= 0) return unit(0, 'minute')
  if (minutes < 60) return unit(Math.max(5, Math.round(minutes / 5) * 5), 'minute')
  return unit(Math.round(minutes / 30) / 2, 'hour')
}
