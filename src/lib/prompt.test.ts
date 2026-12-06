import { describe, expect, it } from 'vitest'
import { buildLearnPrompt } from './prompt'
import { RECS } from '../content/recommendations'
import { buildReportHtml } from './export'
import { buildPlan } from './engine'

describe('buildLearnPrompt', () => {
  it('includes the task title, why, steps, and threats', () => {
    const rec = RECS.find((r) => r.id === 'money-mfa')!
    const prompt = buildLearnPrompt(rec)
    expect(prompt).toContain(rec.title)
    expect(prompt).toContain(rec.why.slice(0, 40))
    expect(prompt).toContain(rec.steps[0].slice(0, 20))
    expect(prompt).toContain('Someone getting into your bank or investment account')
  })

  it('is beginner-oriented and self-contained', () => {
    const rec = RECS[0]
    const prompt = buildLearnPrompt(rec)
    expect(prompt).toMatch(/beginner|plain-language|jargon-free/i)
    expect(prompt).toMatch(/common mistakes|verify/i)
    expect(prompt.length).toBeGreaterThan(300)
  })

  it('every recommendation yields a usable prompt', () => {
    for (const rec of RECS) {
      const prompt = buildLearnPrompt(rec)
      expect(prompt.length).toBeGreaterThan(200)
      expect(prompt).toContain(rec.title)
    }
  })

  it('helps choose between tools when tools are listed', () => {
    const rec = RECS.find((r) => r.id === 'password-manager')!
    expect(rec.tools!.length).toBeGreaterThan(1)
    const prompt = buildLearnPrompt(rec)
    for (const tool of rec.tools!) expect(prompt).toContain(tool.name)
    expect(prompt).toMatch(/free/i)
    expect(prompt).toMatch(/devices|operating systems/i)
    expect(prompt).toMatch(/best fit|recommend/i)
  })

  it('contains none of the person’s answers: it depends only on the task', () => {
    // Two very different people get the same task.
    const quiet = buildPlan({ pm: ['some'], email_mfa: ['sms'], money_accounts: ['bank'], money_mfa: ['sms'] })
    const exposed = buildPlan({
      pm: ['some'],
      email_mfa: ['sms'],
      money_accounts: ['bank', 'crypto'],
      money_mfa: ['sms'],
      crypto_holdings: ['large'],
      public_profile: ['yes'],
      at_risk: ['yes'],
      past_incidents: ['scam'],
      worries: ['scams'],
    })
    const shared = quiet.actions.filter((a) => exposed.actions.some((b) => b.id === a.id))
    expect(shared.length).toBeGreaterThan(0)
    for (const a of shared) {
      const b = exposed.actions.find((x) => x.id === a.id)!
      expect(buildLearnPrompt(a)).toBe(buildLearnPrompt(b))
    }
    // And it is built from the task alone: the function takes nothing else.
    expect(buildLearnPrompt.length).toBeLessThanOrEqual(2)
  })

  it('skips the tool chooser when no tools are listed', () => {
    const rec = RECS.find((r) => !r.tools || r.tools.length === 0)!
    const prompt = buildLearnPrompt(rec)
    expect(prompt).not.toMatch(/choosing between/i)
  })

  it('does not ask for the walkthrough twice when no tools are listed', () => {
    const rec = RECS.find((r) => !r.tools || r.tools.length === 0)!
    const prompt = buildLearnPrompt(rec)
    expect(prompt.match(/walk me through/gi)).toHaveLength(1)
  })
})

describe('export includes AI prompts', () => {
  it('embeds a copyable prompt per action', () => {
    const plan = buildPlan({
      money_accounts: ['bank', 'broker'],
      invest_size: ['medium'],
      money_mfa: ['none'],
      money_alerts: ['no'],
      crypto_holdings: ['none'],
      pm: ['some'],
      email_mfa: ['sms'],
    })
    const html = buildReportHtml(plan, {})
    expect(html).toContain('Learn more with AI')
    expect(html).toContain('ChatGPT')
  })

  it('matches the web plan structure and tasks-vs-steps wording', () => {
    const plan = buildPlan({
      money_accounts: ['bank'],
      invest_size: ['small'],
      money_mfa: ['sms'],
      money_alerts: ['no'],
      crypto_holdings: ['none'],
      pm: ['some'],
      email_mfa: ['sms'],
    })
    const html = buildReportHtml(plan, {})
    expect(html).toContain('Your security plan')
    expect(html).toContain('Your risks, ranked')
    expect(html).toContain('Your tasks')
    expect(html).toContain('Only finished tasks count')
    // The score is never locked behind a number of finished tasks.
    expect(html).not.toMatch(/reveal your score/i)
  })
})
