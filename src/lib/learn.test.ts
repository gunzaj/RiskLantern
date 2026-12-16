import { describe, expect, it } from 'vitest'
import { RECS } from '../content/recommendations'
import { LEARN_CATEGORIES, LEARN_TOPICS } from '../content/learn'
import {
  filterTopics,
  matchesTopic,
  normalize,
  readMinutes,
  relatedTopics,
  topicById,
  topicIdsInPlan,
  topicsForAction,
} from './learn'

const nonEmpty = (s: unknown) => typeof s === 'string' && s.trim().length > 0

describe('learn content integrity', () => {
  it('has unique ids and complete plain-words fields', () => {
    const ids = LEARN_TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of LEARN_TOPICS) {
      expect(nonEmpty(t.name), t.id).toBe(true)
      expect(nonEmpty(t.oneLine), t.id).toBe(true)
      expect(nonEmpty(t.lead), t.id).toBe(true)
      expect(t.simple.length, t.id).toBeGreaterThan(0)
      expect(t.simple.every(nonEmpty), t.id).toBe(true)
      expect(t.how.length, t.id).toBeGreaterThan(0)
      expect(t.how.every(nonEmpty), t.id).toBe(true)
      expect(t.words.length, t.id).toBeGreaterThan(0)
      for (const w of t.words) {
        expect(nonEmpty(w.term) && nonEmpty(w.def), `${t.id}: ${w.term}`).toBe(true)
      }
      expect(LEARN_CATEGORIES, t.id).toContain(t.category)
      expect(['tool', 'concept'], t.id).toContain(t.type)
      if (t.analogy !== undefined) expect(nonEmpty(t.analogy), t.id).toBe(true)
      if (t.howTitle !== undefined) expect(nonEmpty(t.howTitle), t.id).toBe(true)
      for (const x of [...(t.helps ?? []), ...(t.doesnt ?? [])]) expect(nonEmpty(x), t.id).toBe(true)
      for (const tool of t.tools ?? []) {
        expect(nonEmpty(tool.name) && nonEmpty(tool.url), t.id).toBe(true)
        expect(() => new URL(tool.url), `${t.id}: ${tool.url}`).not.toThrow()
      }
    }
  })

  it('references only real plan tasks and related topics', () => {
    const recIds = new Set(RECS.map((r) => r.id))
    const ids = new Set(LEARN_TOPICS.map((t) => t.id))
    for (const t of LEARN_TOPICS) {
      for (const action of t.actions ?? []) expect(recIds.has(action), `${t.id} → ${action}`).toBe(true)
      for (const rel of t.related ?? []) {
        expect(ids.has(rel), `${t.id} → ${rel}`).toBe(true)
        expect(rel, t.id).not.toBe(t.id)
      }
    }
  })

  it('gives every plan task at least one explainer', () => {
    for (const rec of RECS) {
      expect(topicsForAction(rec.id).length, rec.id).toBeGreaterThan(0)
    }
  })

  it('includes the expanded Learn topics and glossary terms', () => {
    const ids = [
      'strong-passwords',
      'account-hacked',
      'lost-phone',
      'money-taken',
      'sessions',
      'browser-extensions',
      'wallet-drainers',
      'address-poisoning',
      'travel-devices',
      'public-wifi',
      'digital-legacy',
      'disk-encryption',
      'card-bank-fraud',
      'ai-voice-scams',
      'job-scams',
      'home-router',
      'stalkerware',
      'old-accounts',
    ]
    for (const id of ids) expect(topicById(id), id).toBeDefined()

    const terms = (id: string) => topicById(id)!.words.map((w) => w.term)
    expect(terms('phishing')).toEqual(
      expect.arrayContaining([
        'Smishing',
        'Quishing',
        'Spear phishing',
        'Business email compromise (BEC)',
        'Typosquatting',
        'Malvertising',
        'MFA fatigue / push bombing',
        'OTP phishing',
      ]),
    )
    expect(terms('malware')).toEqual(
      expect.arrayContaining(['Infostealer', 'Session cookie', 'Stalkerware', 'Stealer logs']),
    )
    expect(terms('address-verification')).toEqual(
      expect.arrayContaining(['Permit signature', 'Blind signing', 'Address poisoning']),
    )
    expect(terms('device-backup')).toEqual(
      expect.arrayContaining(['3-2-1 backup', 'Offline copy', 'Immutable copy']),
    )
    expect(terms('two-factor')).toEqual(expect.arrayContaining(['Push bombing / MFA fatigue', 'OTP phishing']))
    expect(terms('port-freeze-pin')).toEqual(expect.arrayContaining(['Voicemail PIN']))
    expect(terms('official-apps')).toEqual(expect.arrayContaining(['Supply-chain attack', 'Tampered device']))
  })

  it('links browser extensions to official apps and sessions to recovery options', () => {
    expect(topicById('browser-extensions')!.actions).toContain('official-apps')
    expect(topicById('sessions')!.actions).toContain('recovery-options')
  })
})

describe('learn helpers', () => {
  it('matches words in the title, body or glossary, ignoring case and accents', () => {
    const t = topicById('sim-swap')!
    expect(matchesTopic(t, 'SIM')).toBe(true)
    expect(matchesTopic(t, 'text message')).toBe(true)
    expect(matchesTopic(t, 'zzznotfound')).toBe(false)
    expect(normalize('Sécurité')).toBe('securite')
  })

  it('filters by search and category together', () => {
    const crypto = filterTopics(LEARN_TOPICS, '', 'crypto')
    expect(crypto.length).toBeGreaterThan(0)
    expect(crypto.every((t) => t.category === 'crypto')).toBe(true)
    expect(filterTopics(LEARN_TOPICS, 'passkey', 'all').some((t) => t.id === 'passkeys')).toBe(true)
    expect(filterTopics(LEARN_TOPICS, 'passkey', 'money').some((t) => t.id === 'passkeys')).toBe(false)
    expect(filterTopics(LEARN_TOPICS, 'deepfake', 'all').some((t) => t.id === 'ai-voice-scams')).toBe(true)
    expect(filterTopics(LEARN_TOPICS, 'stalkerware', 'all').some((t) => t.id === 'stalkerware')).toBe(true)
  })

  it('maps topic ids in a plan and related topics', () => {
    const inPlan = topicIdsInPlan(['password-manager', 'mfa-email'])
    expect(inPlan.has('password-manager')).toBe(true)
    expect(inPlan.has('authenticator-app')).toBe(true)
    expect(inPlan.has('low-profile')).toBe(false)
    const seed = topicById('seed-phrase')!
    expect(relatedTopics(seed).map((t) => t.id)).toContain('hardware-wallet')
    expect(relatedTopics(seed).every((t) => t.id !== 'seed-phrase')).toBe(true)
  })

  it('gives every topic a short read time', () => {
    for (const t of LEARN_TOPICS) {
      const n = readMinutes(t)
      expect(n).toBeGreaterThanOrEqual(1)
      expect(n).toBeLessThanOrEqual(10)
    }
  })
})
