import { describe, expect, it } from 'vitest'
import { visibleQuestions } from './questions'

describe('visibleQuestions', () => {
  const cryptoIds = ['hww', 'seed_handling', 'backup', 'verify', 'passphrase']

  it('shows all base questions when no answers are given', () => {
    const qs = visibleQuestions({})
    const ids = qs.map((q) => q.id)
    expect(ids).toContain('pm')
    expect(ids).toContain('crypto_holdings')
    cryptoIds.forEach((id) => expect(ids).not.toContain(id))
  })

  it('reveals crypto questions once the user holds crypto', () => {
    const qs = visibleQuestions({ crypto_holdings: ['medium'] })
    const ids = qs.map((q) => q.id)
    cryptoIds.forEach((id) => expect(ids).toContain(id))
  })

  it('keeps crypto questions hidden when the user holds no crypto', () => {
    const qs = visibleQuestions({ crypto_holdings: ['none'] })
    const ids = qs.map((q) => q.id)
    cryptoIds.forEach((id) => expect(ids).not.toContain(id))
  })
})
