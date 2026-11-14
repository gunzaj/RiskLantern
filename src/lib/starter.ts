import type { ActionBadge, MilestoneId, PlannedAction } from './types'
import { unmetRequires } from './engine'
import { isActionDone } from './progress'

// Badge priority when several candidates qualify: things worth doing first
// come first.
const BADGE_ORDER: ActionBadge[] = ['do-first', 'easiest', 'best-value', 'biggest-shield']

const MILESTONE_ORDER: MilestoneId[] = ['today', 'week', 'later']

function badgeRank(a: PlannedAction): number {
  if (a.badges.length === 0) return BADGE_ORDER.length
  return BADGE_ORDER.indexOf(a.badges[0])
}

// Pick the "Start with this" task. Badges are assigned by impact score before
// bucketing, so a high-impact 90-minute task can carry a badge yet sit at the
// bottom of "Later" — pointing the starter button at the end of the page.
// To stay coherent, the starter always comes from the earliest milestone that
// still has unfinished work, so the button scrolls a short distance to a task
// the user can actually do now. Within that bucket, badge priority wins.
export function pickStarter(
  actions: PlannedAction[],
  done: Record<string, boolean>,
): PlannedAction | undefined {
  const open = actions.filter((a) => !isActionDone(a, done))
  if (open.length === 0) return undefined
  // Never suggest a task whose requirements are still unfinished — suggest
  // the requirement instead. Falls back to all open tasks if everything
  // remaining is blocked (e.g. a dependency cycle).
  const unblocked = open.filter((a) => unmetRequires(a, actions, done).length === 0)
  const pool = unblocked.length > 0 ? unblocked : open
  const earliestRank = Math.min(
    ...pool.map((a) => MILESTONE_ORDER.indexOf(a.milestone)),
  )
  const inBucket = pool.filter(
    (a) => MILESTONE_ORDER.indexOf(a.milestone) === earliestRank,
  )
  return [...inBucket].sort(
    (a, b) => badgeRank(a) - badgeRank(b) || a.minutes - b.minutes,
  )[0]
}
