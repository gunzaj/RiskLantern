import { describe, expect, it } from 'vitest'
import { buildReportHtml } from './export'
import type { PlanResult, PlannedAction } from '../lib/types'

const action: PlannedAction = {
  id: 'demo',
  title: 'Use a <script>alert("x")</script> password manager',
  category: 'accounts',
  threats: ['phishing', 'password-reuse'],
  effort: 1,
  reduction: 0.5,
  time: '~5 minutes',
  why: 'Why <b>bold</b>',
  steps: ['Step one', 'Step two'],
  subtasks: ['sub one', 'sub two'],
  points: 50,
  milestone: 'today',
  badges: [],
}

const plan: PlanResult = {
  tier: 0,
  tierName: 'Tier 0: Default',
  tierSummary: 'Summary',
  personas: [],
  threats: [
    {
      threat: {
        id: 'phishing',
        name: 'Phishing & impersonation scams',
        blurb: 'Fake <em>emails</em>',
        likelihood: () => 0,
        impact: () => 0,
      },
      likelihood: 2,
      impact: 2,
      score: 4,
    },
  ],
  actions: [action],
}

describe('buildReportHtml', () => {
  it('escapes HTML in titles, steps and threat blurbs', () => {
    const html = buildReportHtml(plan, {})
    expect(html).toContain('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;')
    expect(html).not.toContain('<script>alert')
    expect(html).toContain('Why &lt;b&gt;bold&lt;/b&gt;')
    expect(html).toContain('Fake &lt;em&gt;emails&lt;/em&gt;')
  })

  it('lists every defended threat, not just the first', () => {
    const html = buildReportHtml(plan, {})
    expect(html).toContain('phishing, password reuse')
  })

  it('carries only relevant truthy done keys, dropping stale and falsy entries', () => {
    const html = buildReportHtml(plan, {
      demo: true,
      'demo:0': true,
      'demo:1': false,
      'stale-action': true,
    })
    // carried JSON embeds the filtered done map
    expect(html).toContain('"demo":true')
    expect(html).toContain('"demo:0":true')
    expect(html).not.toContain('"demo:1"')
    expect(html).not.toContain('stale-action')
  })
})
