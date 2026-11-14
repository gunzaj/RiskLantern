// Supported languages. `name` is the language written in itself, which is what
// a picker must show: someone who cannot read English still has to find theirs.
export const LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
] as const

export type Locale = (typeof LOCALES)[number]['code']

export const DEFAULT_LOCALE: Locale = 'en'

export const isLocale = (value: unknown): value is Locale =>
  LOCALES.some((l) => l.code === value)

export const LANG_KEY = 'risklantern.lang'

// A saved choice wins; otherwise the first browser language we support
// ("pt-BR" and "de-AT" match on the part before the dash); otherwise English.
export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (isLocale(saved)) return saved
  } catch {
    // storage unavailable, fall through to the browser language
  }
  const preferred = typeof navigator === 'undefined' ? [] : (navigator.languages ?? [navigator.language])
  for (const tag of preferred) {
    const base = tag?.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return DEFAULT_LOCALE
}
