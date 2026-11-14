import type { LocalePack } from '../../index'
import { ui } from './ui'
import { questions } from './questions'
import { threats } from './threats'
import { recs } from './recs'

const pack: LocalePack = { ui, content: { questions, threats, recs } }
export default pack
