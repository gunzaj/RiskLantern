import type { MilestoneId } from './types'

// Labels describe what the buckets really contain: work of a given length, not
// effort tier. The thresholds live in engine.ts and must stay in step with these.
export const MILESTONES: { id: MilestoneId; label: string; blurb: string }[] = [
  {
    id: 'today',
    label: 'Do today',
    blurb: 'Under 15 minutes each. Start at the top and knock out a few.',
  },
  {
    id: 'week',
    label: 'This week',
    blurb: 'Up to an hour each. Worth setting aside an evening for.',
  },
  {
    id: 'later',
    label: 'Later',
    blurb: 'The bigger jobs — an afternoon or more. These pay off most as your stakes grow.',
  },
]

export function milestoneLabel(id: MilestoneId): string {
  return MILESTONES.find((m) => m.id === id)?.label ?? id
}
