import { getLocale, t, type Locale } from '../i18n'
import type { ActionBadge } from './types'

// Badges describe a task, they don't order it: sections are ordered by time
// and dependencies (see buildPlan), so no label may promise "do this first".
export function badgeMeta(
  badge: ActionBadge,
  locale: Locale = getLocale(),
): { label: string; hint: string } {
  return { label: t(`badge.${badge}.label`, undefined, locale), hint: t(`badge.${badge}.hint`, undefined, locale) }
}
