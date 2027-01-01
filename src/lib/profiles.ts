import { QUESTIONS } from '../content/questions'
import { relevantAnswers } from './questions'
import type { Answers } from './types'

// Test support: answer sets the assessment could really produce, generated
// from a seed so a failing profile can be reproduced. Used by the checks that
// run the plan rules across thousands of profiles.

/** Small seeded generator (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** One profile: every question the assessment would show, answered the way its
 *  rules allow (one pick for single choice, "none of these" never beside a
 *  real answer, optional questions sometimes skipped). */
export function randomProfile(seed: number): Answers {
  const next = rng(seed)
  const answers: Answers = {}
  for (const q of QUESTIONS) {
    const seen = relevantAnswers(answers)
    if (q.showIf && !q.showIf(seen)) continue
    const options = q.options.filter((o) => !o.showIf || o.showIf(seen))
    if (options.length === 0) continue
    if (q.type === 'single') {
      if (!q.required && next() < 0.06) continue
      answers[q.id] = [options[Math.floor(next() * options.length)].value]
      continue
    }
    const exclusive = options.filter((o) => o.exclusive)
    const open = options.filter((o) => !o.exclusive)
    if (open.length === 0 || (exclusive.length > 0 && next() < 0.25)) {
      answers[q.id] = [exclusive[Math.floor(next() * exclusive.length)].value]
      continue
    }
    const picks = open.filter(() => next() < 0.35)
    answers[q.id] = (picks.length > 0 ? picks : [open[Math.floor(next() * open.length)]]).map((o) => o.value)
  }
  return answers
}
