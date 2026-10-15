import type { ActionBadge } from './types'

// Badges describe a task, they don't order it: sections are ordered by time
// and dependencies (see buildPlan), so no label may promise "do this first".
export const BADGE_META = {
  'do-first': {
    label: 'Foundation',
    hint: 'Other protections build on this one',
    cls: 'bg-lantern-400 text-ink',
  },
  'best-value': {
    label: 'Best value',
    hint: 'Most protection for the time it takes',
    cls: 'bg-lantern-50 text-lantern-700 ring-1 ring-inset ring-lantern-200',
  },
  'biggest-shield': {
    label: 'Biggest shield',
    hint: 'Blocks the most risk on your list',
    cls: 'bg-night text-[#efe9e1]',
  },
  easiest: {
    label: 'Easiest win',
    hint: 'Least effort on your list',
    cls: 'bg-sage-100 text-sage-700',
  },
} as const satisfies Record<ActionBadge, { label: string; hint: string; cls: string }>
