import { clamp } from './motion'

// Stage names and captions live in the UI dictionary as `lantern.stage.<id>.name` / `.sub`.
export type LanternStageId = 'unlit' | 'ember' | 'flickering' | 'glowing' | 'radiant' | 'full'

export const LANTERN_STAGES: readonly { min: number; id: LanternStageId }[] = [
  { min: 0, id: 'unlit' },
  { min: 0.01, id: 'ember' },
  { min: 0.25, id: 'flickering' },
  { min: 0.5, id: 'glowing' },
  { min: 0.8, id: 'radiant' },
  { min: 1, id: 'full' },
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
export function nextStageHint(earned: number, max: number): { id: LanternStageId; points: number } | null {
  const share = litShare(earned, max)
  const next = LANTERN_STAGES.find((s) => s.min > share && s.min > 0.01)
  if (!next) return null
  return { id: next.id, points: Math.max(1, Math.ceil(next.min * max - earned)) }
}
