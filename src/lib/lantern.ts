import { clamp } from './motion'

/** Share of points earned, 0..1. */
export function litShare(earned: number, max: number): number {
  return max > 0 ? clamp(earned / max) : 0
}

/** What the lantern draws. A curve, so the first tasks light it noticeably and
 *  the last ones ease off, instead of crawling up from a dim ember. */
export function visualLit(share: number): number {
  return Math.pow(clamp(share), 0.6)
}

/** The share that draws as the given brightness: the inverse of visualLit. */
export function shareForLit(lit: number): number {
  return Math.pow(clamp(lit), 1 / 0.6)
}

