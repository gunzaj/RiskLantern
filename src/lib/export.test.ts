import { describe, expect, it } from 'vitest'
import { buildReportHtml, planFingerprint } from './export'
import type { PlanResult, PlannedAction } from '../lib/types'

const action: PlannedAction = {
  id: 'demo',
  title: 'Use a <script>alert("x")</script> password manager',
  category: 'accounts',
  threats: ['phishing', 'password-reuse'],
  effort: 1,
  reduction: 0.5,
  time: '~5 minutes',
  minutes: 5,
  why: 'Why <b>bold</b>',
  steps: ['Step one', 'Step two'],
  subtasks: ['sub one', 'sub two'],
  points: 50,
  milestone: 'today',
  badges: [],
}

const plan: PlanResult = {
  tier: 0,
  tierName: 'Risk level: Everyday',
  tierSummary: 'Summary',
  personas: [],
  worries: [],
    covered: [],
    skipped: [],
    moreCount: 0,
  extras: [],
  protections: [],
  skipAdvice: [],
  reveal: { kind: 'top', risk: '' },
  seedFollowUp: false,
  noStep: {},
      urgentActions: [],
  threats: [
    {
      threat: {
        id: 'phishing',
        name: 'Phishing & <em>impersonation</em> scams',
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
  it('escapes HTML in titles, text and threat names', () => {
    const html = buildReportHtml(plan, {})
    expect(html).toContain('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;')
    expect(html).not.toContain('<script>alert')
    expect(html).toContain('Why &lt;b&gt;bold&lt;/b&gt;')
    expect(html).toContain('Phishing &amp; &lt;em&gt;impersonation&lt;/em&gt; scams')
  })

  it('lists every defended threat, not just the first', () => {
    const html = buildReportHtml(plan, {})
    expect(html).toContain('Scams and fake messages, Reused and leaked passwords')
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

  it('wraps the main checkbox in a label so it can be clicked', () => {
    const plain = { ...plan, actions: [{ ...action, subtasks: undefined }] }
    expect(buildReportHtml(plain, {})).toMatch(
      /<label class="main-label">\s*<input type="checkbox" class="main-check"/,
    )
  })

  it('shows the real score and count in the page itself, never a placeholder zero', () => {
    const fresh = buildReportHtml(plan, {})
    expect(fresh).toContain('<b id="earned">0</b>')
    expect(fresh).toContain('0 of 1 tasks done.')
    const finished = buildReportHtml(plan, { 'demo:0': true, 'demo:1': true })
    expect(finished).toContain('<b id="earned">50</b>')
    expect(finished).toContain('aria-valuenow="50"')
    expect(finished).toContain('1 of 1 tasks done.')
    // A half-finished task scores nothing, as in the app.
    expect(buildReportHtml(plan, { 'demo:0': true })).toContain('<b id="earned">0</b>')
  })

  it('has one page heading, a labelled score meter, and no hover-only tooltips', () => {
    const html = buildReportHtml(plan, {})
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('role="meter"')
    expect(html).not.toMatch(/ title="/)
  })

  it('unchecks everything in the page with Undo, without a browser dialog', () => {
    const html = buildReportHtml(plan, {})
    expect(html).not.toContain('confirm(')
    expect(html).toContain('id="undo"')
  })

  it('keeps inline JSON from closing the script tag', () => {
    const html = buildReportHtml(plan, { 'demo:0': true })
    const script = html.slice(html.lastIndexOf('<script>'))
    expect(script.match(/<\/script>/g)).toHaveLength(1)
  })
})

// Runs the exported file's inline script against a minimal fake DOM and
// returns the "N of M tasks done." text it renders.
function openExport(html: string, storage: Map<string, string>): string {
  const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'))
  const el = () => ({
    textContent: '',
    style: { setProperty() {} },
    hidden: true,
    setAttribute() {},
    focus() {},
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {},
  })
  const els: Record<string, ReturnType<typeof el>> = {}
  const actionEl = {
    getAttribute: (n: string) => (n === 'data-id' ? 'demo' : '50'),
    classList: { toggle() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
  }
  new Function('localStorage', 'document', script)(
    {
      getItem: (k: string) => storage.get(k) ?? null,
      setItem: (k: string, v: string) => storage.set(k, v),
    },
    {
      querySelectorAll: () => [actionEl],
      querySelector: () => null,
      getElementById: (id: string) => (els[id] ??= el()),
    },
  )
  return els.progress.textContent
}

describe('exported plan storage', () => {
  const allDone = { demo: true, 'demo:0': true, 'demo:1': true }

  it('scopes storage to the plan', () => {
    const other = { ...plan, actions: [{ ...action, id: 'other' }] }
    expect(planFingerprint(plan)).not.toBe(planFingerprint(other))
  })

  it('prefers the progress embedded in a newer export over older saved progress', () => {
    const storage = new Map<string, string>()
    storage.set(
      `risklantern-exported-plan:${planFingerprint(plan)}`,
      JSON.stringify({ base: 1000, done: {} }),
    )
    expect(openExport(buildReportHtml(plan, allDone, 2000), storage)).toBe('1 of 1 tasks done.')
  })

  it('keeps progress saved from the same or a later export', () => {
    const storage = new Map<string, string>()
    storage.set(
      `risklantern-exported-plan:${planFingerprint(plan)}`,
      JSON.stringify({ base: 2000, done: allDone }),
    )
    expect(openExport(buildReportHtml(plan, {}, 2000), storage)).toBe('1 of 1 tasks done.')
    expect(openExport(buildReportHtml(plan, {}, 1000), storage)).toBe('1 of 1 tasks done.')
  })

  it('ignores progress saved under the old shared key', () => {
    const storage = new Map([['risklantern-exported-plan', JSON.stringify(allDone)]])
    expect(openExport(buildReportHtml(plan, {}, 2000), storage)).toBe('0 of 1 tasks done.')
  })
})
