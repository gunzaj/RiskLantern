import type { ActionBadge } from './types'

export const BADGE_META = {
  'do-first': { label: 'Do this first', cls: 'bg-lantern-400 text-ink' },
  'best-value': { label: 'Best bang for buck', cls: 'bg-lantern-50 text-lantern-700 ring-1 ring-inset ring-lantern-200' },
  'biggest-shield': { label: 'Biggest shield', cls: 'bg-night text-[#efe9e1]' },
  easiest: { label: 'Easiest win', cls: 'bg-sage-100 text-sage-700' },
} as const satisfies Record<ActionBadge, { label: string; cls: string }>
