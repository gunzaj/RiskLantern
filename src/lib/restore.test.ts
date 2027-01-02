import { beforeEach, describe, expect, it } from 'vitest'
import { DEMO_ANSWERS } from '../content/demo'
import { buildPlan } from './engine'
import { buildReportHtml } from './export'
import { setActionDone, threatStatus } from './progress'
import { lanternLit } from './protections'
import { FILE_MARKER, parsePlanFile } from './restore'

describe('saved plan file', () => {
  const plan = buildPlan(DEMO_ANSWERS, 'en')
  const done = setActionDone(plan.actions[0], {}, true)
  const html = buildReportHtml(plan, done, 1_800_000_000_000, 'en', { answers: DEMO_ANSWERS, basis: DEMO_ANSWERS })

  it('restores answers, finished tasks and score from the file it saved', () => {
    const result = parsePlanFile(html)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.plan.answers).toEqual(DEMO_ANSWERS)
    expect(result.plan.basis).toEqual(DEMO_ANSWERS)
    expect(result.plan.done).toEqual(done)
    expect(result.skipped).toBe(0)
    // Same answers and ticks give the same plan and the same score.
    const again = buildPlan(result.plan.basis, 'en', { done: result.plan.done })
    expect(again.actions.map((a) => a.id)).toEqual(plan.actions.map((a) => a.id))
  })

  it('says before saving what the file holds, and shows the lantern, protections and risk statuses', () => {
    expect(html).toContain('This file holds your answers')
    expect(html).toContain(`--lit:${lanternLit(plan.protections, plan.actions[0].points, 1000).toFixed(3)}`)
    const inPlace = plan.protections.filter((p) => p.inPlace).length
    expect(html).toContain(`${inPlace} of ${plan.protections.length} protections already in place`)
    for (const { threat } of plan.threats.slice(0, 5)) {
      expect(html).toContain(`data-risk="${threat.id}" data-status="${threatStatus(plan, threat.id, done).status}"`)
    }
    // The sample plan has no answers of the reader's to put in a file.
    expect(buildReportHtml(plan, done, 1, 'en')).not.toContain(FILE_MARKER)
  })

  it('carries the urgent steps, which cannot be the one thing missing from the file', () => {
    const exposed = {
      ...DEMO_ANSWERS,
      money_accounts: ['bank', 'crypto'],
      crypto_holdings: ['small'],
      crypto_where: ['hot'],
      backup: ['multi'],
      seed_handling: ['typed'],
      seed_where: ['site'],
      verify: ['computer'],
    }
    const urgentPlan = buildPlan(exposed, 'en')
    expect(urgentPlan.urgentActions.map((a) => a.id)).toEqual(['seed-compromised'])
    const file = buildReportHtml(urgentPlan, { 'seed-compromised:0': true }, 1, 'en', { answers: exposed, basis: exposed })
    expect(file).toContain('data-id="seed-compromised"')
    expect(file).toContain('Act right now')
    expect(file).toContain('Never restore your old words into the new wallet')
    // Ticks on urgent steps travel with the file, but the score stays the plan's.
    expect(file).toContain('"seed-compromised:0":true')
    expect(file).toContain(`0 of ${urgentPlan.actions.length} tasks done.`)
    expect(file.indexOf('data-id="seed-compromised"')).toBeLessThan(file.indexOf('class="threats"'))
    // A plan with nothing urgent has no such section.
    expect(html).not.toContain('class="urgent"')
  })

  it('holds the whole plan: optional extra steps and what can be skipped', () => {
    expect(plan.extras.length).toBeGreaterThan(0)
    expect(html).toContain('More steps (optional)')
    for (const extra of plan.extras) expect(html, extra.id).toContain(`data-id="${extra.id}"`)
    expect(html).toContain('What you can skip')
    expect(html).toContain('Paying for antivirus.')
    // Ticking an extra never moves the score or the task count.
    const extra = plan.extras[0]
    const ticked = buildReportHtml(plan, setActionDone(extra, done, true), 1, 'en')
    expect(ticked).toContain(`<b id="earned">${plan.actions[0].points}</b>`)
    expect(ticked).toContain(`1 of ${plan.actions.length} tasks done.`)
    expect(ticked).toContain('"aside":1')
  })

  it('keeps the dates of the plan, so a restored plan is not mistaken for a new one', () => {
    const now = 1_800_000_000_000
    const built = now - 120 * 24 * 60 * 60 * 1000
    const dated = buildReportHtml(plan, done, now, 'en', { answers: DEMO_ANSWERS, basis: DEMO_ANSWERS, createdAt: built, checkedAt: built + 1000 })
    const result = parsePlanFile(dated, now)
    expect(result.ok && result.plan.createdAt).toBe(built)
    expect(result.ok && result.plan.checkedAt).toBe(built + 1000)
    const withIncident = buildReportHtml(plan, done, now, 'en', { answers: DEMO_ANSWERS, basis: DEMO_ANSWERS, incidentAt: now - 5000 })
    const incident = parsePlanFile(withIncident, now)
    expect(incident.ok && incident.plan.incidentAt).toBe(now - 5000)
    // A date in the future would hold the check-up back: it is not believed.
    const future = parsePlanFile(dated.replace(`"createdAt":${built}`, `"createdAt":${now + 10_000}`), now)
    expect(future.ok && future.plan.createdAt).toBeUndefined()
  })

  it('keeps only question ids, answer values and task ids it knows', () => {
    const payload = {
      app: 'risklantern',
      schema: 1,
      answers: { pm: ['all', '<img src=x onerror=alert(1)>'], nope: ['x'], email_mfa: 'app', updates: ['yes'] },
      done: { 'password-manager': true, 'evil:0': true, 'updates-on': 'yes', __proto__: { polluted: true } },
      basis: 7,
    }
    const result = parsePlanFile(JSON.stringify(payload))
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.plan.answers).toEqual({ pm: ['all'], updates: ['yes'] })
    expect(result.plan.basis).toEqual(result.plan.answers)
    expect(result.plan.done).toEqual({ 'password-manager': true })
    // An older file: what no longer applies is counted, not silently dropped.
    expect(result.skipped).toBe(3)
    expect(({} as Record<string, unknown>).polluted).toBeUndefined()
  })

  it('fails safely, with a reason, on files that are damaged or not ours', () => {
    const error = (text: string) => {
      const r = parsePlanFile(text)
      return r.ok ? 'ok' : r.error
    }
    expect(error('<html><body>My holiday photos</body></html>')).toBe('notOurs')
    expect(error('{"app":"other","schema":2,"answers":{"pm":["all"]}}')).toBe('notOurs')
    expect(error('not json at all')).toBe('notOurs')
    // A plan saved before answers were stored in the file.
    expect(error(buildReportHtml(plan, done, 1, 'en'))).toBe('old')
    expect(error(html.replace('"answers":{', '"answers":{{'))).toBe('damaged')
    expect(error('{"app":"risklantern","answers":{"pm":["all"]}}')).toBe('damaged')
    expect(error('{"app":"risklantern","schema":2,"answers":{"zzz":["a"]}}')).toBe('empty')
    expect(error('{"app":"risklantern","schema":2,"answers":[1,2]}')).toBe('empty')
    expect(error('x'.repeat(5 * 1024 * 1024))).toBe('tooBig')
  })

  it('never reads script text from the file as data to run', () => {
    const hostile = html.replace('</footer>', '</footer><script>window.pwned = true</script>')
    const result = parsePlanFile(hostile)
    expect(result.ok).toBe(true)
    expect((globalThis as Record<string, unknown>).pwned).toBeUndefined()
  })
})

describe('check-up timing', () => {
  const memory = new Map<string, string>()
  beforeEach(() => {
    memory.clear()
    ;(globalThis as Record<string, unknown>).localStorage = {
      getItem: (k: string) => memory.get(k) ?? null,
      setItem: (k: string, v: string) => memory.set(k, v),
      removeItem: (k: string) => memory.delete(k),
    }
  })
  const DAY = 24 * 60 * 60 * 1000

  it('is offered 90 days after the plan was built or last checked, never before', async () => {
    const store = await import('./storage')
    const t0 = 1_800_000_000_000
    store.save({ answers: DEMO_ANSWERS, done: {} }, t0)
    expect(store.load().createdAt).toBe(t0)
    expect(store.checkupDue(store.load(), t0 + 89 * DAY)).toBe(false)
    expect(store.checkupDue(store.load(), t0 + 90 * DAY)).toBe(true)
    // "Not now" holds for a week, and is kept through ordinary saves.
    store.snoozeCheckup(t0 + 90 * DAY)
    store.save({ answers: DEMO_ANSWERS, done: { 'password-manager': true } }, t0 + 91 * DAY)
    expect(store.checkupDue(store.load(), t0 + 92 * DAY)).toBe(false)
    expect(store.checkupDue(store.load(), t0 + 98 * DAY)).toBe(true)
    store.markChecked(t0 + 100 * DAY)
    expect(store.checkupDue(store.load(), t0 + 150 * DAY)).toBe(false)
    expect(store.checkupDue(store.load(), t0 + 190 * DAY)).toBe(true)
    // The date lives in this browser only, and goes with everything else.
    store.clear()
    expect(store.load().checkedAt).toBeUndefined()
    expect(store.checkupDue(store.load(), t0 + 400 * DAY)).toBe(false)
  })

  it('stops treating an incident as recent thirty days after it was reported', async () => {
    const store = await import('./storage')
    const t0 = 1_800_000_000_000
    const hacked = { ...DEMO_ANSWERS, past_incidents: ['hacked', 'breach'], incident_recent: ['hacked'] }
    store.save({ answers: hacked, done: {} }, t0)
    expect(store.load(t0).incidentAt).toBe(t0)
    // Still urgent on day 30, with the date untouched by ordinary saves.
    store.save({ answers: hacked, done: { 'password-manager': true } }, t0 + 10 * DAY)
    const day30 = store.load(t0 + 30 * DAY)
    expect(day30.incidentAt).toBe(t0)
    expect(buildPlan(day30.basis, 'en').urgentActions.map((a) => a.id)).toEqual(['account-hacked'])
    // On day 31 the answer reads "longer ago": no emergency, but the raised risk stays.
    const day31 = store.load(t0 + 31 * DAY)
    expect(day31.answers.incident_recent).toEqual(['none'])
    expect(day31.basis.incident_recent).toEqual(['none'])
    expect(day31.answers.past_incidents).toEqual(['hacked', 'breach'])
    expect(buildPlan(day31.basis, 'en').urgentActions).toEqual([])
    const score = (a: typeof hacked) => buildPlan(a, 'en').threats.find((t) => t.threat.id === 'password-reuse')!.score
    expect(score(day31.answers as typeof hacked)).toBe(score(hacked))

    // Reporting something new restarts the thirty days.
    store.save({ answers: hacked, done: {} }, t0 + 40 * DAY)
    expect(store.load(t0 + 41 * DAY).incidentAt).toBe(t0 + 40 * DAY)
    expect(store.load(t0 + 41 * DAY).answers.incident_recent).toEqual(['hacked'])
    // "None" carries no date.
    store.save({ answers: { ...hacked, incident_recent: ['none'] }, done: {} }, t0 + 42 * DAY)
    expect(store.load(t0 + 43 * DAY).incidentAt).toBeUndefined()
  })

  it('starts the thirty days now for a plan saved before the date existed, and keeps a restored date', async () => {
    const store = await import('./storage')
    const t0 = 1_800_000_000_000
    const hacked = { ...DEMO_ANSWERS, past_incidents: ['hacked'], incident_recent: ['hacked'] }
    memory.set('risklantern.v1', JSON.stringify({ version: 2, answers: hacked, done: {} }))
    // With no date yet it is never expired on sight.
    expect(store.load(t0 + 500 * DAY).answers.incident_recent).toEqual(['hacked'])
    store.save({ answers: hacked, done: {} }, t0)
    expect(store.load(t0).incidentAt).toBe(t0)
    // A date that comes with the data (a restored file) wins over "now".
    store.clear()
    store.save({ answers: hacked, done: {}, incidentAt: t0 - 29 * DAY }, t0)
    expect(store.load(t0).incidentAt).toBe(t0 - 29 * DAY)
    expect(store.load(t0 + 2 * DAY).answers.incident_recent).toEqual(['none'])
  })

  it('keeps a check-up that was left midway, and drops it with everything else', async () => {
    const store = await import('./storage')
    expect(store.loadCheckupDraft()).toBeNull()
    store.saveCheckupDraft({ answers: { ...DEMO_ANSWERS, pm: ['all'], nope: ['x'] }, step: 2, choice: { accounts: 'changed', devices: 'same' } })
    const draft = store.loadCheckupDraft()!
    expect(draft.step).toBe(2)
    expect(draft.choice).toEqual({ accounts: 'changed', devices: 'same' })
    expect(draft.answers.pm).toEqual(['all'])
    expect(draft.answers.nope).toBeUndefined()
    memory.set('risklantern.checkup-draft.v1', JSON.stringify({ version: 2, answers: {}, step: 'x', choice: { a: 'maybe' } }))
    expect(store.loadCheckupDraft()).toEqual({ answers: {}, step: 0, choice: {} })
    store.clear()
    expect(store.loadCheckupDraft()).toBeNull()
  })

  it('reads a plan saved before this release without losing answers or progress', async () => {
    const store = await import('./storage')
    memory.set('risklantern.v1', JSON.stringify({ version: 2, answers: DEMO_ANSWERS, done: { 'money-alerts': true } }))
    const loaded = store.load()
    expect(loaded.answers).toEqual(DEMO_ANSWERS)
    expect(loaded.basis).toEqual(DEMO_ANSWERS)
    expect(loaded.done).toEqual({ 'money-alerts': true })
    // No date yet: the check-up is not sprung on an old plan at once.
    expect(store.checkupDue(loaded)).toBe(false)
  })
})
