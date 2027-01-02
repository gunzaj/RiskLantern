// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { buildPlan } from '../lib/engine'
import { buildReportHtml } from '../lib/export'
import { buildLearnPrompt } from '../lib/prompt'
import { visibleGroups, visibleQuestions } from '../lib/questions'
import { LANG_KEY, LOCALES, detectLocale, isLocale } from './locales'
import { getLocale, setLocale, t, tp } from './index'

afterEach(async () => {
  await setLocale('en')
  localStorage.clear()
})

describe('t()', () => {
  it('fills placeholders and leaves unknown ones alone', () => {
    expect(t('assessment.posOf', { n: 3, total: 12 })).toBe('3 of 12')
    expect(t('plan.worries.high', {})).toBe('#{rank} for you. Worth the worry.')
  })

  it('picks plural forms', () => {
    expect(tp('build.fact.steps', 1)).toBe('step to take')
    expect(tp('build.fact.steps', 3)).toBe('steps to take')
  })
})

describe('detectLocale', () => {
  it('prefers a saved choice, then the browser language, then English', () => {
    expect(detectLocale()).toBe('en')
    localStorage.setItem(LANG_KEY, 'it')
    expect(detectLocale()).toBe('it')
    localStorage.setItem(LANG_KEY, 'xx')
    expect(detectLocale()).toBe('en')
  })

  it('knows exactly the supported languages', () => {
    expect(LOCALES.map((l) => l.code)).toEqual(['en', 'de', 'es', 'fr', 'pt', 'it'])
    expect(isLocale('de')).toBe(true)
    expect(isLocale('nl')).toBe(false)
  })
})

describe('switching language', () => {
  it('persists the choice, sets <html lang> and the page title', async () => {
    await setLocale('de')
    expect(getLocale()).toBe('de')
    expect(localStorage.getItem(LANG_KEY)).toBe('de')
    expect(document.documentElement.lang).toBe('de')
    expect(document.title).toBe(t('meta.title', undefined, 'de'))
    expect(document.title).not.toBe(t('meta.title', undefined, 'en'))
  })
})

// These run against every language once its pack exists, so a locale cannot
// ship a plan that quietly falls back to English or drops a step.
describe.each(LOCALES.filter((l) => l.code !== 'en').map((l) => l.code))('plan in %s', (code) => {
  const answers = {
    pm: ['none'],
    email_mfa: ['sms'],
    sms_money: ['yes'],
    money_accounts: ['bank', 'crypto'],
    crypto_holdings: ['medium'],
    crypto_where: ['hot'],
    worries: ['phishing', 'simswap'],
  }

  it('translates the plan, questions, prompt and export', async () => {
    await setLocale(code)
    const plan = buildPlan(answers, code)
    const english = buildPlan(answers, 'en')

    // Same plan, same order, same progress keys: only the words change.
    expect(plan.actions.map((a) => a.id)).toEqual(english.actions.map((a) => a.id))
    expect(plan.actions.map((a) => a.points)).toEqual(english.actions.map((a) => a.points))
    expect(plan.actions.map((a) => a.subtasks?.length)).toEqual(english.actions.map((a) => a.subtasks?.length))
    expect(plan.tierName).not.toBe(english.tierName)
    expect(plan.tierSummary).not.toBe(english.tierSummary)
    expect(plan.threats[0].threat.name).not.toBe(english.threats[0].threat.name)
    expect(plan.personas).not.toEqual(english.personas)

    const [q] = visibleQuestions({}, code)
    expect(q.title).not.toBe(visibleQuestions({}, 'en')[0].title)
    expect(visibleGroups({}, code)[0].label).not.toBe('Basics')

    const rec = plan.actions[0]
    expect(buildLearnPrompt(rec, code)).not.toBe(buildLearnPrompt(english.actions[0], 'en'))
    expect(buildLearnPrompt(rec, code)).toContain(rec.title)

    const html = buildReportHtml(plan, {}, Date.UTC(2026, 0, 15), code)
    expect(html).toContain(`<html lang="${code}">`)
    expect(html).toContain(rec.title)
    expect(html).not.toContain('Your risks, ranked.')
    expect(html).not.toContain('>Uncheck everything<')
    // Every task on the plan is in the file, with its steps.
    for (const a of plan.actions) expect(html).toContain(`data-id="${a.id}"`)
  })
})

describe('Learn explainers', () => {
  it('are fetched on demand, and shown in the reader\'s language once they arrive', async () => {
    const { getLearn, loadLearn } = await import('./index')
    const { localizeLearnTopic } = await import('./content')
    const { LEARN_TOPICS } = await import('../content/learn')
    const topic = LEARN_TOPICS.find((x) => x.id === 'seed-phrase')!
    await setLocale('de')
    // The language pack itself does not carry them: the first page stays small.
    expect(getLearn('de')).toBeUndefined()
    expect(localizeLearnTopic(topic, 'de').oneLine).toBe(topic.oneLine)
    await loadLearn('de')
    const german = localizeLearnTopic(topic, 'de')
    expect(german.oneLine).not.toBe(topic.oneLine)
    expect(german.how).toHaveLength(topic.how.length)
    // Links and tool names always come from the source.
    expect(german.tools?.map((x) => x.url)).toEqual(topic.tools?.map((x) => x.url))
    expect(german.tools?.map((x) => x.name)).toEqual(topic.tools?.map((x) => x.name))
    // English needs no fetch.
    await loadLearn('en')
    expect(getLearn('en')).toBeUndefined()
  })
})
