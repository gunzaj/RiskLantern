import type { ActionBadge } from './types'

// Badges describe a task, they don't order it: sections are ordered by time
// and dependencies (see buildPlan), so no label may promise "do this first".
export const BADGE_META = {
  'do-first': {
    label: 'Foundation',
    hint: 'Other protections build on this one',
  },
  'best-value': {
    label: 'Best value',
    hint: 'Most protection for the time it takes',
  },
  'biggest-shield': {
    label: 'Biggest shield',
    hint: 'Blocks the most risk on your list',
  },
  easiest: {
    label: 'Easiest win',
    hint: 'Least effort on your list',
  },
} as const satisfies Record<ActionBadge, { label: string; hint: string }>
