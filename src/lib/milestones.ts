import type { MilestoneId } from './types'

export const MILESTONES: { id: MilestoneId; label: string; blurb: string }[] = [
  {
    id: 'today',
    label: 'Do today',
    blurb: 'Quick wins. Each takes minutes and blocks the most likely attacks.',
  },
  {
    id: 'week',
    label: 'This week',
    blurb: 'Bigger upgrades worth an hour or so of your time.',
  },
  {
    id: 'later',
    label: 'Later',
    blurb: 'Structural work that pays off as your stakes grow.',
  },
]

export function milestoneLabel(id: MilestoneId): string {
  return MILESTONES.find((m) => m.id === id)?.label ?? id
}
