// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Plan from './Plan'
import * as store from '../lib/storage'
import { DEMO_ANSWERS } from '../content/demo'
import type { Answers } from '../lib/types'

beforeAll(() => {
  // jsdom has no layout engine: no media queries and no canvas.
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
    onchange: null,
  })) as unknown as typeof window.matchMedia
  HTMLCanvasElement.prototype.getContext = (() => null) as unknown as HTMLCanvasElement['getContext']
  Element.prototype.scrollIntoView = () => {}
})

function renderPlan(answers: Answers, extra: Partial<store.Store> = {}) {
  store.save({ answers, done: {}, ...extra })
  return render(
    <MemoryRouter initialEntries={['/plan']}>
      <Routes>
        <Route path="/plan" element={<Plan />} />
        <Route path="/assessment" element={<p>assessment</p>} />
        <Route path="*" element={<p>elsewhere</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

const $ = (sel: string) => document.querySelector(sel)
const $$ = (sel: string) => [...document.querySelectorAll(sel)]
const before = (a: Element | null, b: Element | null) =>
  !!a && !!b && !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
const score = () => Number($('[role="meter"]')!.getAttribute('aria-valuenow'))

const HOLDER: Answers = {
  ...DEMO_ANSWERS,
  money_accounts: ['bank', 'crypto'],
  crypto_holdings: ['medium'],
  crypto_where: ['hot'],
  backup: ['cloud'],
  seed_handling: ['typed'],
  verify: ['computer'],
  past_incidents: ['hacked'],
}

describe('Plan page', () => {
  beforeEach(() => localStorage.clear())
  afterEach(cleanup)

  it('opens with the reveal, then protections, the first step, risks, tasks, and what to skip', () => {
    renderPlan(DEMO_ANSWERS)
    expect($('[data-reveal]')!.textContent).toMatch(/Your real number one is|your number one risk/i)
    expect($('[data-protections-title]')!.textContent).toMatch(/\d+ of \d+ protections already in place/)
    const order = ['[data-protections]', '[data-start-here]', '[data-risk-id]', '.task-list', '[data-skip-section]'].map($)
    order.forEach((el, i) => i > 0 && expect(before(order[i - 1], el), String(i)).toBe(true))
    expect($$('[data-risk-id]')).toHaveLength(5)
    expect($$('[data-skip-item]').length).toBeGreaterThanOrEqual(3)
    expect($('[data-skip-section]')!.closest('details')).toBeNull()
    expect($('[data-emergency-toggle]')).toBeNull()
    expect(document.body.textContent).not.toMatch(/Pinned at the top/)
    expect(document.body.textContent).not.toMatch(/\d{3} min\b/)
  })

  it('encourages a first step instead of saying "0 protections"', () => {
    renderPlan({ ...DEMO_ANSWERS, pm: ['none'], email_mfa: ['none'], sms_money: ['yes'], updates: ['no'], device_backup: ['no'] })
    expect($('[data-protections-title]')!.textContent).toBe('Your first protection is one step away')
    expect(document.body.textContent).not.toMatch(/\b0 of \d+ protections/)
  })

  it('shows every risk status in words, and never "Needs work" without a linked task', () => {
    renderPlan(DEMO_ANSWERS)
    for (const li of $$('[data-risk-id]')) {
      const pill = li.querySelector('[data-threat-status]')!
      expect(['Needs work', 'Partly covered', 'Covered', 'No extra step needed']).toContain(pill.textContent)
      expect(pill.querySelector('svg')).toBeTruthy()
      if (pill.getAttribute('data-threat-status') === 'needs-work') expect(li.querySelector('[data-before-after]')).toBeTruthy()
    }
  })

  it('earns points for a finished task and keeps them in storage', () => {
    renderPlan(DEMO_ANSWERS)
    expect(score()).toBe(0)
    const box = $('.task-list [role="checkbox"][aria-checked="false"]') as HTMLElement
    const id = box.getAttribute('data-check')!
    fireEvent.click(box)
    expect(score()).toBeGreaterThan(0)
    const done = store.load().done
    expect(done[id] || done[`${id}:0`]).toBe(true)
  })

  it('opens optional extra steps without changing the score', () => {
    renderPlan(DEMO_ANSWERS)
    fireEvent.click($('.task-list [role="checkbox"]') as HTMLElement)
    const earned = score()
    expect($$('[data-more-steps] .task-row')).toHaveLength(0)
    fireEvent.click($('[data-more-toggle]') as HTMLElement)
    const extras = $$('[data-more-steps] .task-row')
    expect(extras.length).toBeGreaterThan(0)
    expect(score()).toBe(earned)
    // Finishing an extra is allowed, and still adds no points.
    fireEvent.click(extras[0].querySelector('[role="checkbox"]') as HTMLElement)
    expect(score()).toBe(earned)
  })

  it('treats only recent incidents as emergencies, and asks calmly where words were typed', () => {
    renderPlan(HOLDER)
    // Saved before the follow-ups existed: an incident with no date is not urgent.
    expect($('[data-act-now-strip]')).toBeNull()
    expect($('[data-seed-prompt]')).toBeTruthy()
    expect($('[data-required="get-hww"]')).toBeTruthy()
    cleanup()
    localStorage.clear()

    renderPlan({ ...HOLDER, seed_where: ['site'], incident_recent: ['hacked'] })
    const urgent = $$('[data-act-now-strip] [data-check]').map((el) => el.getAttribute('data-check'))
    expect(urgent.sort()).toEqual(['account-hacked', 'seed-compromised'])
    expect($('[data-seed-prompt]')).toBeNull()
  })

  it('steps the urgent strip back to one line once every urgent step is ticked', () => {
    renderPlan({ ...HOLDER, seed_where: ['site'], incident_recent: ['none'] })
    const strip = () => $('[data-act-now-strip]')!
    expect(strip().getAttribute('data-act-now-done')).toBe('false')
    expect($('[data-act-now-summary]')).toBeNull()
    fireEvent.click(strip().querySelector('[role="checkbox"]') as HTMLElement)
    expect(strip().getAttribute('data-act-now-done')).toBe('true')
    expect($('[data-act-now-summary]')!.textContent).toBe('All urgent steps are done.')
    expect((strip().querySelector('details') as HTMLDetailsElement).open).toBe(false)
    // Unticking brings the strip back in full.
    fireEvent.click(strip().querySelector('[role="checkbox"]') as HTMLElement)
    expect(strip().getAttribute('data-act-now-done')).toBe('false')
    // While a step is open there is nothing to fold, so no hidden keyboard stop.
    expect(strip().querySelector('details')).toBeNull()
    expect(strip().querySelector('summary')).toBeNull()
  })

  it('reads the score and the points out as text, not as labels a browser may ignore', () => {
    renderPlan(DEMO_ANSWERS)
    for (const el of $$('.odo, .task-points')) expect(el.hasAttribute('aria-label')).toBe(false)
    expect($('.odo .sr-only')!.textContent).toBe('0')
    expect($('.task-points .sr-only')!.textContent).toMatch(/^\d+ points$/)
  })

  it('offers a checklist-only file beside the one that can be loaded back', () => {
    renderPlan(DEMO_ANSWERS)
    expect($('[data-save-plan]')).toBeTruthy()
    expect($('[data-save-checklist]')!.textContent).toBe('Save checklist only')
    expect($('[data-checklist-note]')!.textContent).toMatch(/leaves your answers out/)
  })

  it('leads from a protection that is not in place to the task that puts it there', () => {
    renderPlan(DEMO_ANSWERS)
    // In place: plain text. Not yet: a button.
    expect($('[data-protection="email-2fa"] button')).toBeNull()
    const row = $('[data-protection="money-2fa"] button') as HTMLElement
    expect(row.getAttribute('data-protection-task')).toBe('money-mfa')
    fireEvent.click(row)
    expect(document.querySelector('.task-sheet.is-open, [role="dialog"]')).toBeTruthy()
  })

  it('picks up a tick made in another tab instead of overwriting it', () => {
    renderPlan(DEMO_ANSWERS)
    const boxes = $$('.task-list [role="checkbox"]') as HTMLElement[]
    const [first, second] = boxes.map((b) => b.getAttribute('data-check')!)
    // The other tab finishes the first task and saves.
    const other = store.load()
    const done = { ...other.done, [first]: true, ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`${first}:${i}`, true])) }
    localStorage.setItem(store.KEY, JSON.stringify({ ...other, done }))
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: store.KEY }))
    })
    expect($(`[data-check="${first}"]`)!.getAttribute('aria-checked')).toBe('true')
    // A tick here now keeps both.
    fireEvent.click($(`[data-check="${second}"]`) as HTMLElement)
    const saved = store.load().done
    expect(saved[first] || saved[`${first}:0`]).toBe(true)
    expect(saved[second] || saved[`${second}:0`]).toBe(true)
  })

  it('starts again from storage when the answers change in another tab', () => {
    renderPlan(DEMO_ANSWERS)
    expect($('[data-act-now-strip]')).toBeNull()
    const other = store.load()
    const answers = { ...DEMO_ANSWERS, past_incidents: ['hacked'], incident_recent: ['hacked'] }
    localStorage.setItem(store.KEY, JSON.stringify({ ...other, answers, basis: answers }))
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: store.KEY }))
    })
    expect($('[data-act-now-strip]')).toBeTruthy()
  })

  it('offers the check-up after 90 days, and "Not now" holds for the visit', () => {
    renderPlan(DEMO_ANSWERS, { createdAt: Date.now() - 100 * 24 * 60 * 60 * 1000 })
    expect($('[data-checkup-offer]')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Not now' }))
    expect($('[data-checkup-offer]')).toBeNull()
    expect(store.checkupDue(store.load())).toBe(false)
    cleanup()
    localStorage.clear()
    renderPlan(DEMO_ANSWERS, { createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000 })
    expect($('[data-checkup-offer]')).toBeNull()
  })

  it('says once what an answer update changed', () => {
    store.save({ answers: DEMO_ANSWERS, done: {} })
    store.commitAnswers({
      ...DEMO_ANSWERS,
      money_accounts: ['bank', 'broker', 'crypto'],
      crypto_holdings: ['medium'],
      crypto_where: ['hot'],
      backup: ['none'],
      seed_handling: ['never'],
      verify: ['computer'],
    })
    render(
      <MemoryRouter initialEntries={['/plan']}>
        <Plan />
      </MemoryRouter>,
    )
    expect($('[data-plan-change]')!.textContent).toMatch(/tasks? (was|were) added to your plan because your answers about .*Crypto/)
    fireEvent.click(screen.getByRole('button', { name: 'Got it' }))
    expect($('[data-plan-change]')).toBeNull()
    expect(store.peekChange()).toBeNull()
  })
})
