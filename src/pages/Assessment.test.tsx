// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import Assessment from './Assessment'
import * as store from '../lib/storage'
import type { Answers } from '../lib/types'

// Answers to every question before the crypto gate.
const BEFORE_CRYPTO: Answers = {
  pm: ['all'],
  email_mfa: ['app'],
  sms_money: ['no'],
  updates: ['yes'],
  device_backup: ['yes'],
  past_incidents: ['nothing'],
  family: ['yes'],
  travel: ['often'],
  public_profile: ['no'],
  at_risk: ['no'],
  money_accounts: ['crypto'],
  money_alerts: ['yes'],
  worries: ['scams'],
}

// Answers to every question before the money accounts question.
const BEFORE_MONEY: Answers = {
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
}

// The plan page reads answers from storage, never from router state.
function PlanStub() {
  const state = useLocation().state
  return (
    <>
      <pre data-testid="plan">{JSON.stringify(store.load().answers)}</pre>
      <pre data-testid="plan-state">{JSON.stringify(state)}</pre>
    </>
  )
}

function renderAssessment(state?: { edit?: boolean }) {
  render(
    <MemoryRouter initialEntries={[{ pathname: '/assessment', state }]}>
      <Routes>
        <Route path="/" element={<p>landing</p>} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/plan" element={<PlanStub />} />
      </Routes>
    </MemoryRouter>,
  )
}

const heading = () => screen.getByRole('heading', { level: 2 }).textContent

// Single-choice picks advance after a short beat; settle it.
const finishBuild = () =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(12000)
  })
const settle = () => act(() => vi.advanceTimersByTime(500))

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  localStorage.clear()
})

describe('Assessment', () => {
  it('auto-advances after a single-choice answer and saves it', () => {
    renderAssessment()
    expect(heading()).toBe('How do you manage passwords?')
    fireEvent.click(screen.getByRole('radio', { name: /some accounts/ }))
    expect(heading()).toBe('How do you manage passwords?')
    expect(store.loadDraft()).toEqual({ pm: ['some'] })
    settle()
    expect(heading()).toBe('What protects your main email account besides the password?')
    expect(store.loadDraft()).toEqual({ pm: ['some'] })
  })

  it('requires at least one pick on multi-choice questions', () => {
    store.saveDraft({
      pm: ['all'],
      email_mfa: ['app'],
      sms_money: ['no'],
      updates: ['yes'],
      device_backup: ['yes'],
    })
    renderAssessment()
    expect(heading()).toBe('Has any of this ever happened to you?')
    const next = screen.getByRole('button', { name: /Continue/ })
    expect(next).toHaveProperty('disabled', true)
    fireEvent.click(screen.getByRole('checkbox', { name: /phished/ }))
    expect(next).toHaveProperty('disabled', false)
    fireEvent.click(next)
    expect(heading()).toBe('Would anyone need access to your assets if something happened to you?')
  })

  it('resumes at the first unanswered question', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    expect(heading()).toBe('Do you hold cryptocurrency?')
  })

  it('starts at the first question when editing from the plan', () => {
    store.save({ answers: BEFORE_CRYPTO, done: {} })
    renderAssessment({ edit: true })
    expect(heading()).toBe('How do you manage passwords?')
    expect(screen.getByRole('radio', { name: /Password manager everywhere/ }).getAttribute('aria-checked')).toBe('true')
  })

  it('keeps answers out of router history and keeps progress when re-finishing', async () => {
    store.save({ answers: BEFORE_CRYPTO, done: { 'password-manager': true } })
    store.saveDraft({ ...BEFORE_CRYPTO, crypto_holdings: ['none'] })
    renderAssessment()
    fireEvent.click(screen.getByRole('button', { name: /Show my plan/ }))
    await finishBuild()
    expect(screen.getByTestId('plan-state').textContent).toBe('null')
    expect(store.load().answers.crypto_holdings).toEqual(['none'])
  })

  it('clears a “none” answer when another option is picked, and vice versa', () => {
    store.saveDraft(BEFORE_MONEY)
    renderAssessment()
    expect(heading()).toBe('Do you have any of these money accounts?')

    const bank = () => screen.getByRole('checkbox', { name: /Bank/ })
    const none = () => screen.getByRole('checkbox', { name: /None of these/ })

    fireEvent.click(bank())
    fireEvent.click(none())
    expect(bank().getAttribute('aria-checked')).toBe('false')
    expect(none().getAttribute('aria-checked')).toBe('true')

    fireEvent.click(bank())
    expect(bank().getAttribute('aria-checked')).toBe('true')
    expect(none().getAttribute('aria-checked')).toBe('false')
  })

  it('reveals crypto questions for holders and finishes without them otherwise', async () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    fireEvent.click(screen.getByRole('radio', { name: /under \$1,000/ }))
    settle()
    expect(heading()).toBe('Do you use a hardware wallet?')
    expect(screen.getByText(/question 15 of ~19/)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /Back/ }))
    expect(heading()).toBe('Do you hold cryptocurrency?')
    fireEvent.click(screen.getByRole('radio', { name: /No crypto/ }))
    settle()
    await finishBuild()

    const answers = JSON.parse(screen.getByTestId('plan').textContent!) as Answers
    expect(answers.crypto_holdings).toEqual(['none'])
    expect(answers.hww).toBeUndefined()
  })

  it('labels the button Skip until a single-choice answer is picked', () => {
    store.saveDraft({ pm: ['all'] })
    renderAssessment()
    expect(screen.getByRole('button', { name: /Skip/ })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /Back/ }))
    expect(heading()).toBe('How do you manage passwords?')
    expect(screen.getByRole('button', { name: /Continue/ })).toBeTruthy()
  })

  it('shows which section the question belongs to', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    expect(screen.getByText('Crypto', { selector: '[aria-current="step"]' })).toBeTruthy()
    expect(screen.getByText(/Crypto · 1 of 1/)).toBeTruthy()
  })

  it('shows the build screen after the last answer, then opens the plan', async () => {
    store.saveDraft({ ...BEFORE_CRYPTO, crypto_holdings: ['none'] })
    renderAssessment()
    fireEvent.click(screen.getByRole('button', { name: /Show my plan/ }))
    expect(screen.getByText('We’re building your plan')).toBeTruthy()
    expect(screen.queryByTestId('plan')).toBeNull()
    expect(store.loadDraft()).toEqual({})
    await finishBuild()
    const answers = JSON.parse(screen.getByTestId('plan').textContent!) as Answers
    expect(answers.crypto_holdings).toEqual(['none'])
  })

  it('lets you skip the build screen', () => {
    store.saveDraft({ ...BEFORE_CRYPTO, crypto_holdings: ['none'] })
    renderAssessment()
    fireEvent.click(screen.getByRole('button', { name: /Show my plan/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }))
    expect(screen.getByTestId('plan')).toBeTruthy()
  })

  it('names the page in the document title', () => {
    renderAssessment()
    expect(document.title).toBe('Assessment · RiskLantern')
  })
})
