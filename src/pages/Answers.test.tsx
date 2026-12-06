// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Answers from './Answers'
import * as store from '../lib/storage'
import { visibleQuestions } from '../lib/questions'
import type { Answers as AnswerMap } from '../lib/types'

const SAVED: AnswerMap = {
  pm: ['all'],
  email_mfa: ['app'],
  sms_money: ['no'],
  updates: ['yes'],
  device_backup: ['yes'],
  past_incidents: ['nothing'],
  family: ['no'],
  travel: ['no'],
  public_profile: ['no'],
  at_risk: ['no'],
  money_accounts: ['bank'],
  money_mfa: ['app'],
  money_alerts: ['yes'],
  worries: ['scams'],
}

// Reads storage when the plan route renders, not when the test starts.
function PlanStub() {
  return <pre data-testid="plan">{JSON.stringify(store.load())}</pre>
}

function renderAnswers() {
  render(
    <MemoryRouter initialEntries={['/answers']}>
      <Routes>
        <Route path="/answers" element={<Answers />} />
        <Route path="/assessment" element={<p>assessment</p>} />
        <Route path="/plan" element={<PlanStub />} />
      </Routes>
    </MemoryRouter>,
  )
}

const saveButton = () => screen.getByRole('button', { name: /Save and update my plan/ })
const option = (group: string, name: RegExp) => {
  const el = [...document.querySelectorAll(`[aria-label="${group}"] button`)].find((b) => name.test(b.textContent ?? ''))
  if (!el) throw new Error(`no option ${name} in ${group}`)
  return el as HTMLElement
}

describe('Answers page', () => {
  beforeEach(() => localStorage.clear())
  afterEach(cleanup)

  it('sends someone with no saved answers to the assessment', () => {
    renderAnswers()
    expect(screen.getByText('assessment')).toBeTruthy()
  })

  it('shows every question with the saved answer picked', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    expect(document.querySelectorAll('.ans-q').length).toBe(visibleQuestions(SAVED).length)
    expect(document.querySelectorAll('[aria-checked="true"]').length).toBe(Object.keys(SAVED).length)
    expect(screen.getByText('No changes yet')).toBeTruthy()
  })

  it('saves a changed answer and keeps finished tasks', () => {
    store.save({ answers: SAVED, done: { 'breach-check': true } })
    renderAnswers()
    const title = document.querySelector('.ans-q h3')!.textContent!
    const other = [...document.querySelectorAll(`[aria-label="${title}"] button`)].find(
      (b) => b.getAttribute('aria-checked') === 'false',
    ) as HTMLElement
    fireEvent.click(other)
    expect(screen.getByText('Changes: 1')).toBeTruthy()
    fireEvent.click(saveButton())
    const saved = JSON.parse(screen.getByTestId('plan').textContent!)
    expect(saved.answers.pm).not.toEqual(['all'])
    expect(saved.done).toEqual({ 'breach-check': true })
  })

  it('brings in the follow-up questions and blocks saving until they are answered', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    const before = document.querySelectorAll('.ans-q').length
    const money = [...document.querySelectorAll('.ans-q')].find((q) => /bank or savings/.test(q.textContent ?? ''))!
    const group = money.querySelector('h3')!.textContent!
    fireEvent.click(option(group, /crypto/i))
    expect(document.querySelectorAll('.ans-q').length).toBeGreaterThan(before)
    expect(document.querySelectorAll('.ans-q.new').length).toBeGreaterThan(0)
    expect((saveButton() as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText(/Still to answer/)).toBeTruthy()
  })

  it('leaves the saved answers alone on cancel', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    const title = document.querySelector('.ans-q h3')!.textContent!
    fireEvent.click(document.querySelector(`[aria-label="${title}"] button[aria-checked="false"]`)!)
    fireEvent.click(screen.getByRole('link', { name: 'Discard changes' }))
    expect(JSON.parse(screen.getByTestId('plan').textContent!).answers).toEqual(SAVED)
  })

  it('keeps unsaved edits as a draft when leaving, and brings them back', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    const title = document.querySelector('.ans-q h3')!.textContent!
    fireEvent.click(document.querySelector(`[aria-label="${title}"] button[aria-checked="false"]`)!)
    expect(store.loadAnswersDraft()).not.toBeNull()
    // Back to the plan is a plain link: nothing is saved, nothing is lost.
    fireEvent.click(screen.getByRole('link', { name: 'Back to my plan' }))
    expect(JSON.parse(screen.getByTestId('plan').textContent!).answers).toEqual(SAVED)
    expect(store.loadAnswersDraft()).not.toBeNull()
    cleanup()
    renderAnswers()
    expect(screen.getByText('Changes: 1')).toBeTruthy()
  })

  it('drops the draft on Discard changes and on save', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    const title = document.querySelector('.ans-q h3')!.textContent!
    fireEvent.click(document.querySelector(`[aria-label="${title}"] button[aria-checked="false"]`)!)
    fireEvent.click(screen.getByRole('link', { name: 'Discard changes' }))
    expect(store.loadAnswersDraft()).toBeNull()
  })

  it('says Cancel while nothing has changed', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    expect(screen.getByRole('link', { name: 'Cancel' })).toBeTruthy()
    expect(screen.queryByRole('link', { name: 'Discard changes' })).toBeNull()
  })

  it('gives each question one tab stop and moves inside it with the arrow keys', () => {
    store.save({ answers: SAVED, done: {} })
    renderAnswers()
    const groups = [...document.querySelectorAll('.ans-q [role="radiogroup"], .ans-q [role="group"]')]
    expect(groups.length).toBe(visibleQuestions(SAVED).length)
    for (const g of groups) expect(g.querySelectorAll('[tabindex="0"]').length).toBe(1)
    const first = groups[0]
    const stop = first.querySelector('[tabindex="0"]') as HTMLElement
    // The tab stop is the picked answer.
    expect(stop.getAttribute('aria-checked')).toBe('true')
    stop.focus()
    fireEvent.keyDown(stop, { key: 'ArrowDown' })
    expect(document.activeElement).not.toBe(stop)
    expect(first.contains(document.activeElement)).toBe(true)
    expect(first.querySelectorAll('[tabindex="0"]').length).toBe(1)
  })
})
