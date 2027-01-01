import { describe, expect, it } from 'vitest'
import { buildPlan, getAllUrgentActions } from './engine'
import { filterSprintActions, setActionDone, sprintStats, threatStatus } from './progress'
import { buildCheckupIcs } from './offlineExports'
import { CHECKUP_AFTER_DAYS } from './checkupRhythm'
import { RECS } from '../content/recommendations'
import { DEMO_ANSWERS } from '../content/demo'
import { LOCALES } from '../i18n/locales'
import { en } from '../i18n/locales/en'

describe('V2 Arc: Act right now emergency routing', () => {
  it('routes urgent incident steps into urgentActions and never into This week', () => {
    const plan = buildPlan({
      ...DEMO_ANSWERS,
      past_incidents: ['hacked', 'stolen', 'phished'],
      incident_recent: ['hacked', 'stolen', 'phished'],
    })
    const urgentIds = plan.urgentActions.map((a) => a.id)
    expect(urgentIds).toContain('account-hacked')
    expect(urgentIds).toContain('lost-phone')
    expect(urgentIds).toContain('money-taken')

    const regularIds = plan.actions.map((a) => a.id)
    expect(regularIds).not.toContain('account-hacked')
    expect(regularIds).not.toContain('lost-phone')
    expect(regularIds).not.toContain('money-taken')
    expect(plan.actions.reduce((s, a) => s + a.points, 0)).toBe(1000)
  })

  it('keeps every incident guide reachable without a plan, for the Hacked? page', () => {
    const all = getAllUrgentActions('en')
    expect(all.map((a) => a.id).sort()).toEqual(['account-hacked', 'lost-phone', 'money-taken', 'seed-compromised'])
  })

  it('treats an incident from years ago as a raised risk, not as an emergency', () => {
    const old = buildPlan({ ...DEMO_ANSWERS, past_incidents: ['hacked', 'phished'], incident_recent: ['none'] })
    expect(old.urgentActions).toEqual([])
    // A saved plan from before the 30-day question existed counts as older.
    expect(buildPlan({ ...DEMO_ANSWERS, past_incidents: ['hacked'] }).urgentActions).toEqual([])
    const calm = buildPlan({ ...DEMO_ANSWERS, past_incidents: ['nothing'] })
    const score = (p: typeof old, id: string) => p.threats.find((t) => t.threat.id === id)!.score
    expect(score(old, 'password-reuse')).toBeGreaterThan(score(calm, 'password-reuse'))
    // Only what was recent gets its guide.
    const one = buildPlan({ ...DEMO_ANSWERS, past_incidents: ['hacked', 'phished'], incident_recent: ['phished'] })
    expect(one.urgentActions.map((a) => a.id)).toEqual(['money-taken'])
  })
})

describe('V2 Arc: 15-minute sprint mode', () => {
  it('hides tasks over 15 minutes and calculates sprint progress, time left, and points left', () => {
    const plan = buildPlan(DEMO_ANSWERS)
    const filtered = filterSprintActions(plan.actions, true)
    expect(filtered.length).toBeGreaterThan(0)
    expect(filtered.every((a) => a.minutes <= 15)).toBe(true)
    expect(filterSprintActions(plan.actions, false).length).toBe(plan.actions.length)

    const initial = sprintStats(plan.actions, {})
    expect(initial.completed).toBe(0)
    expect(initial.total).toBe(filtered.length)
    expect(initial.minutesLeft).toBeGreaterThan(0)
    expect(initial.pointsLeft).toBeGreaterThan(0)

    const nextDone = setActionDone(filtered[0], {}, true)
    const afterOne = sprintStats(plan.actions, nextDone)
    expect(afterOne.completed).toBe(1)
    expect(afterOne.minutesLeft).toBe(initial.minutesLeft - filtered[0].minutes)
    expect(afterOne.pointsLeft).toBe(initial.pointsLeft - filtered[0].points)
  })
})

describe('V2 Arc: Before/After threat status transitions', () => {
  it('transitions cleanly from needs work -> partly covered -> covered as defending tasks complete', () => {
    const plan = buildPlan(DEMO_ANSWERS)
    const targetThreat = plan.threats.find((th) => {
      const defs = plan.actions.filter((a) => a.threats.includes(th.threat.id))
      return defs.length >= 2 && threatStatus(plan, th.threat.id, {}).habits === 0
    })
    expect(targetThreat).toBeDefined()
    const tid = targetThreat!.threat.id
    const defenders = plan.actions.filter((a) => a.threats.includes(tid))

    expect(threatStatus(plan, tid, {}).status).toBe('needs-work')

    let done = setActionDone(defenders[0], {}, true)
    expect(threatStatus(plan, tid, done).status).toBe('partly')

    for (const d of defenders) done = setActionDone(d, done, true)
    expect(threatStatus(plan, tid, done).status).toBe('covered')
  })
})

describe('V2 Arc: 90-day checkup .ics offline generator', () => {
  it('produces a valid RFC 5545 VCALENDAR 90 days ahead, the same rhythm as the in-app check-up', () => {
    const plan = buildPlan(DEMO_ANSWERS)
    const fixedNow = new Date('2027-01-01T08:00:00Z')
    const ics = buildCheckupIcs(plan, 'en', fixedNow)
    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('BEGIN:VEVENT')
    // 1 January plus 90 days.
    expect(ics).toContain('DTSTART:20270401T100000Z')
    expect(CHECKUP_AFTER_DAYS).toBe(90)
    expect(ics).toContain('90-day')
    expect(ics).not.toMatch(/6.month/i)
    expect(ics).toContain('BEGIN:VALARM')
    expect(ics).toContain('END:VCALENDAR')
    expect(ics).not.toContain('\u2014')
  })
})

describe('V2 Arc: 2026 security updates and zero em-dashes across all 6 locales', () => {
  it('includes all 3 targeted 2026 security tasks', () => {
    const ids = RECS.filter((r) => r.is2026).map((r) => r.id).sort()
    expect(ids).toEqual(['ai-voice-safeword', 'hw-clear-signing', 'separate-browser-profile'])
  })

  it('contains zero em-dashes in English UI strings and all 5 non-English locale packs', async () => {
    for (const [k, v] of Object.entries(en)) {
      expect(v, `en.${k}`).not.toContain('\u2014')
    }
    for (const loc of LOCALES.filter((l) => l.code !== 'en')) {
      const mod = await import(`../i18n/locales/${loc.code}/index.ts`)
      const serialized = JSON.stringify(mod.default)
      expect(serialized, `locale ${loc.code}`).not.toContain('\u2014')
    }
  })
})
