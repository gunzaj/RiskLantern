import { useEffect, useSyncExternalStore } from 'react'
import { en, type UiKey } from './locales/en'
import { DEFAULT_LOCALE, LANG_KEY, detectLocale, type Locale } from './locales'
import type { ContentPack, LearnText } from './content'

export type { UiKey } from './locales/en'
export { LOCALES, isLocale, type Locale } from './locales'

// A locale pack is a UI dictionary plus the translated content. English is
// bundled (it is the source text and needs no content overlay); every other
// language is its own chunk, fetched only when it is picked. Same-origin, so
// the app still makes no third-party requests.
export interface LocalePack {
  ui: Record<UiKey, string>
  content: ContentPack
}

const loaders: Record<Exclude<Locale, 'en'>, () => Promise<{ default: LocalePack }>> = {
  de: () => import('./locales/de'),
  es: () => import('./locales/es'),
  fr: () => import('./locales/fr'),
  pt: () => import('./locales/pt'),
  it: () => import('./locales/it'),
}

// The Learn library is the largest part of a translation and is read by few
// visits, so it is its own chunk per language: fetched when a screen that shows
// explainers opens, never on the first page load.
type LearnPack = Record<string, LearnText>
const learnLoaders: Record<Exclude<Locale, 'en'>, () => Promise<{ learn: LearnPack }>> = {
  de: () => import('./locales/de/learn'),
  es: () => import('./locales/es/learn'),
  fr: () => import('./locales/fr/learn'),
  pt: () => import('./locales/pt/learn'),
  it: () => import('./locales/it/learn'),
}
const learnPacks: Partial<Record<Locale, LearnPack>> = {}
let learnVersion = 0

const packs: Partial<Record<Locale, LocalePack | null>> = { en: null }
let current: Locale = DEFAULT_LOCALE
const listeners = new Set<() => void>()
// Counts setLocale calls, so a slow pack can tell it has been superseded.
let switches = 0
const INIT_TIMEOUT_MS = 4000

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const getLocale = (): Locale => current

async function load(locale: Locale): Promise<void> {
  if (locale === 'en' || packs[locale]) return
  packs[locale] = (await loaders[locale]()).default
}

/** Translated content for a locale, or undefined for English / not loaded. */
export function getContent(locale: Locale = current): ContentPack | undefined {
  return packs[locale]?.content
}

/** Translated explainers for a locale, once they have arrived. */
export function getLearn(locale: Locale = current): LearnPack | undefined {
  return learnPacks[locale]
}

/** Fetch the explainers for a locale. If that fails (offline), the English
 *  text stands in, which is better than an empty page. */
export async function loadLearn(locale: Locale = current): Promise<void> {
  if (locale === 'en' || learnPacks[locale]) return
  try {
    learnPacks[locale] = (await learnLoaders[locale]()).learn
  } catch {
    learnPacks[locale] = {}
  }
  learnVersion++
  listeners.forEach((fn) => fn())
}

/** For a screen that shows explainers: starts the fetch and says whether the
 *  text in the current language is ready to show. */
export function useLearn(): boolean {
  const snapshot = () => `${current}:${learnVersion}`
  useSyncExternalStore(subscribe, snapshot, snapshot)
  const locale = current
  useEffect(() => {
    void loadLearn(locale)
  }, [locale])
  return locale === 'en' || !!learnPacks[locale]
}

function applyToDocument(locale: Locale) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale
  document.title = t('meta.title', undefined, locale)
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', t('meta.description', undefined, locale))
}

/** Switch language. The pack is fetched first, so the page never flashes
 *  half-translated; if the fetch fails the current language stays. */
export async function setLocale(locale: Locale): Promise<void> {
  // Packs can finish loading out of order; only the latest pick may win.
  const mine = ++switches
  if (locale === current) return
  try {
    await load(locale)
  } catch {
    return
  }
  if (mine !== switches) return
  current = locale
  try {
    localStorage.setItem(LANG_KEY, locale)
  } catch {
    // private mode: the choice just won't survive a reload
  }
  applyToDocument(locale)
  listeners.forEach((fn) => fn())
}

/** Call before the first render so a returning visitor never sees English flash by. */
export async function initLocale(): Promise<void> {
  const wanted = detectLocale()
  const loading = load(wanted)
  let slow: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<'slow'>((resolve) => {
    slow = setTimeout(() => resolve('slow'), INIT_TIMEOUT_MS)
  })
  try {
    if ((await Promise.race([loading, timeout])) === 'slow') {
      // Don't hold the first render hostage to a stalled chunk: start in
      // English and switch once the pack arrives, unless the visitor has
      // picked a language themselves in the meantime.
      void loading.then(
        () => {
          if (switches === 0) void setLocale(wanted)
        },
        () => {},
      )
    } else {
      current = wanted
    }
  } catch {
    current = DEFAULT_LOCALE
  } finally {
    clearTimeout(slow)
  }
  applyToDocument(current)
}

function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
}

/** Look up a UI string. Falls back to English, then to the key itself. */
export function t(key: UiKey, vars?: Record<string, string | number>, locale: Locale = current): string {
  const text = packs[locale]?.ui[key] ?? en[key] ?? key
  return fill(text, vars)
}

/** Plural-aware lookup: uses `${key}_one` / `${key}_other` per the locale's rules. */
export function tp(
  key: string,
  n: number,
  vars?: Record<string, string | number>,
  locale: Locale = current,
): string {
  const form = new Intl.PluralRules(locale).select(n)
  const pick = (suffix: string) => `${key}_${suffix}` as UiKey
  const resolved = pick(form) in en ? pick(form) : pick('other')
  return t(resolved, { n, ...vars }, locale)
}

/** Subscribes the component to language changes and hands back the lookups. */
export function useT() {
  const locale = useSyncExternalStore(subscribe, getLocale, getLocale)
  return { t, tp, locale }
}
