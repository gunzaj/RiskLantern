import { clamp } from './motion'

export const LANTERN_STAGES: readonly { min: number; name: string; sub: string }[] = [
  { min: 0, name: 'Unlit', sub: 'Every risk is still in the dark.' },
  { min: 0.01, name: 'Ember', sub: 'A first spark. Keep going.' },
  { min: 0.25, name: 'Flickering', sub: 'The flame has caught.' },
  { min: 0.5, name: 'Glowing', sub: 'You can see the biggest risks now.' },
  { min: 0.8, name: 'Radiant', sub: 'Almost nothing hides from you.' },
  { min: 1, name: 'Fully lit', sub: 'Every task done. Nothing left in the dark.' },
]

/** Share of points earned, 0..1. */
export function litShare(earned: number, max: number): number {
  return max > 0 ? clamp(earned / max) : 0
}

/** Index of the stage a given share falls in. */
export function stageIndex(share: number): number {
  let idx = 0
  LANTERN_STAGES.forEach((s, i) => {
    if (share >= s.min) idx = i
  })
  return idx
}

/** What the lantern draws. A curve, so the first tasks light it noticeably and
 *  the last ones ease off, instead of crawling up from a dim ember. */
export function visualLit(share: number): number {
  return Math.pow(clamp(share), 0.6)
}

/** Points left until the next stage, or null once fully lit. */
export function nextStageHint(earned: number, max: number): { name: string; points: number } | null {
  const share = litShare(earned, max)
  const next = LANTERN_STAGES.find((s) => s.min > share && s.min > 0.01)
  if (!next) return null
  return { name: next.name, points: Math.max(1, Math.ceil(next.min * max - earned)) }
}
