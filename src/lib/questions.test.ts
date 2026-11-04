import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../content/questions'
import {
  QUESTION_GROUPS,
  normalizeSelection,
  questionGroup,
  relevantAnswers,
  visibleGroups,
  visibleQuestions,
} from './questions'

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

  it('does not let a hidden gate answer keep follow-up questions visible', () => {
    const qs = visibleQuestions({
      money_accounts: ['none'],
      crypto_holdings: ['medium'],
      hww: ['no'],
    })
    const ids = qs.map((q) => q.id)
    expect(ids).toContain('money_accounts')
    cryptoIds.forEach((id) => expect(ids).not.toContain(id))
  })
})

describe('normalizeSelection', () => {
  const money = QUESTIONS.find((q) => q.id === 'money_accounts')!
  const pm = QUESTIONS.find((q) => q.id === 'pm')!

  it('makes an exclusive answer clear the others', () => {
    expect(normalizeSelection(money, ['bank', 'broker', 'none'])).toEqual(['none'])
  })

  it('clears an exclusive answer when a real answer follows', () => {
    expect(normalizeSelection(money, ['none', 'bank'])).toEqual(['bank'])
  })

  it('drops duplicate and unknown values', () => {
    expect(normalizeSelection(money, ['bank', 'bank', 'nope'])).toEqual(['bank'])
  })

  it('keeps a single-choice question to its last value', () => {
    expect(normalizeSelection(pm, ['all', 'some'])).toEqual(['some'])
  })
})

describe('relevantAnswers', () => {
  it('drops answers to questions hidden by a gating answer', () => {
    expect(
      relevantAnswers({ crypto_holdings: ['none'], hww: ['no'], seed_handling: ['typed'], pm: ['all'] }),
    ).toEqual({ crypto_holdings: ['none'], pm: ['all'] })
  })

  it('keeps answers to questions that are visible', () => {
    const answers = { crypto_holdings: ['small'], hww: ['no'] }
    expect(relevantAnswers(answers)).toEqual(answers)
  })

  it('drops answers hidden through a chain of gates', () => {
    // No money accounts hides crypto_holdings, which in turn hides hww.
    expect(
      relevantAnswers({ money_accounts: ['none'], crypto_holdings: ['medium'], hww: ['no'] }),
    ).toEqual({ money_accounts: ['none'] })
  })
})

describe('question groups', () => {
  it('puts every question in exactly one group, in content order', () => {
    const grouped = QUESTION_GROUPS.flatMap((g) => g.ids)
    expect(grouped).toEqual(QUESTIONS.map((q) => q.id))
    for (const q of QUESTIONS) expect(questionGroup(q.id), q.id).toBeDefined()
  })

  it('only lists groups that have visible questions', () => {
    const labels = visibleGroups({ money_accounts: ['none'] }).map((g) => g.label)
    expect(labels).toContain('Basics')
    expect(labels).not.toContain('Crypto')
  })
})
