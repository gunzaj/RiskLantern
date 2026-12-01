import type { RecText } from '../../content'
import { recs1 } from './recs-1'
import { recs2 } from './recs-2'
import { recs3 } from './recs-3'
import { recs4 } from './recs-4'

export const recs: Record<string, RecText> = { ...recs1, ...recs2, ...recs3, ...recs4 }
