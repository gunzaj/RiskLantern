import type { LearnText } from '../../content'
import { learn1 } from './learn-1'
import { learn2 } from './learn-2'
import { learn3 } from './learn-3'

// The Learn library, translated. Keyed by topic id; structure, links and tool
// names stay in src/content/learn.ts.
export const learn: Record<string, LearnText> = { ...learn1, ...learn2, ...learn3 }
