import { getLocale, t, type Locale } from '../i18n'
import type { MilestoneId } from './types'

// The labels describe what the buckets really contain: work of a given length
// (under 15 minutes, up to an hour, longer), not effort tier. The thresholds
// live in engine.ts and must stay in step with the wording in the UI dictionary.
export const MILESTONES: { id: MilestoneId }[] = [{ id: 'today' }, { id: 'week' }, { id: 'later' }]

export function milestoneLabel(id: MilestoneId, locale: Locale = getLocale()): string {
  return t(`milestone.${id}`, undefined, locale)
}
