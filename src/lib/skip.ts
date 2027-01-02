import { t, type Locale } from '../i18n'
import type { PlanResult } from './types'

// "What you can skip": common advice that is not on the list, and steps built
// for a higher risk level, each with one sentence on why. One list for the
// plan page, the saved file and the count on the build screen.
const LEVEL_REASONS = ['separate-inbox', 'lockdown-mode', 'passphrase', 'slip39', 'multisig'] as const

export function skipLines(plan: PlanResult, locale?: Locale): { id: string; text: string }[] {
  return [
    ...plan.skipAdvice.map((id) => ({ id, text: t(`plan.skip.${id}` as const, undefined, locale) })),
    ...plan.skipped.map((n) => {
      const known = LEVEL_REASONS.find((k) => k === n.id)
      return {
        id: n.id,
        text: known
          ? t(`plan.skip.rec.${known}` as const, undefined, locale)
          : `${n.title}. ${t('plan.skip.levelReason', undefined, locale)}`,
      }
    }),
  ]
}
