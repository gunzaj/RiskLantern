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

function Where() {
  return <pre data-testid="where">{useLocation().search}</pre>
}

function renderAssessment(state?: { edit?: boolean }, search = '') {
  render(
    <MemoryRouter initialEntries={[{ pathname: '/assessment', search, state }]}>
      <Where />
      <Routes>
        <Route path="/" element={<p>landing</p>} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/plan" element={<PlanStub />} />
      </Routes>
    </MemoryRouter>,
  )
}

const heading = () => screen.getByRole('heading', { level: 1 }).textContent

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
    expect(heading()).toBe('Where do you keep your passwords?')
    fireEvent.click(screen.getByRole('radio', { name: /some accounts/ }))
    expect(heading()).toBe('Where do you keep your passwords?')
    expect(store.loadDraft()).toEqual({ pm: ['some'] })
    settle()
    expect(heading()).toBe('What do you need to log in to your main email, besides the password?')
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
    fireEvent.click(screen.getByRole('checkbox', { name: /tricked by a scam/ }))
    expect(next).toHaveProperty('disabled', false)
    fireEvent.click(next)
    // A scam, a hacked account or a stolen device gets one follow-up: was it recent?
    expect(heading()).toBe('Which of these happened in the last 30 days?')
    expect(screen.queryByRole('checkbox', { name: /got into one of my accounts/ })).toBeNull()
    fireEvent.click(screen.getByRole('checkbox', { name: /None of them/ }))
    fireEvent.click(screen.getByRole('button', { name: /Continue/ }))
    expect(heading()).toBe('If something happened to you, would someone else need to get to your money or accounts?')
  })

  it('resumes at the first unanswered question', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    expect(heading()).toBe('Roughly how much crypto do you have?')
  })

  it('starts at the first question when editing from the plan', () => {
    store.save({ answers: BEFORE_CRYPTO, done: {} })
    renderAssessment({ edit: true })
    expect(heading()).toBe('Where do you keep your passwords?')
    expect(screen.getByRole('radio', { name: /for all my accounts/ }).getAttribute('aria-checked')).toBe('true')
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
    expect(heading()).toBe('Which of these do you have?')

    const bank = () => screen.getByRole('checkbox', { name: /bank or savings/ })
    const none = () => screen.getByRole('checkbox', { name: /None of these/ })

    fireEvent.click(bank())
    fireEvent.click(none())
    expect(bank().getAttribute('aria-checked')).toBe('false')
    expect(none().getAttribute('aria-checked')).toBe('true')

    fireEvent.click(bank())
    expect(bank().getAttribute('aria-checked')).toBe('true')
    expect(none().getAttribute('aria-checked')).toBe('false')
  })

  it('reveals crypto questions for holders, and the amount cannot be skipped or answered "None"', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    fireEvent.click(screen.getByRole('radio', { name: /Under \$1,000/ }))
    settle()
    expect(heading()).toBe('Where is your crypto?')
    expect(screen.getByText(/Question 15 of about 19/)).toBeTruthy()

    fireEvent.click(screen.getByRole('link', { name: /Back/ }))
    expect(heading()).toBe('Roughly how much crypto do you have?')
    // They ticked "Crypto" two questions ago, so "None" is not on offer.
    expect(screen.queryByRole('radio', { name: 'None' })).toBeNull()
    expect(screen.queryByRole('button', { name: /Skip/ })).toBeNull()
  })

  it('does not let the crypto amount be skipped', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    expect(heading()).toBe('Roughly how much crypto do you have?')
    expect(screen.queryByRole('button', { name: /Skip/ })).toBeNull()
    expect((screen.getByRole('button', { name: /Show my plan|Continue/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it('labels the button Skip until a single-choice answer is picked', () => {
    store.saveDraft({ pm: ['all'], email_mfa: ['app'] })
    renderAssessment()
    expect(heading()).toBe('Does your bank, or any other money account, send you login codes by text message?')
    expect(screen.getByRole('button', { name: /Skip/ })).toBeTruthy()
    fireEvent.click(screen.getByRole('link', { name: /Back/ }))
    expect(heading()).toBe('What do you need to log in to your main email, besides the password?')
    expect(screen.getByRole('button', { name: /Continue/ })).toBeTruthy()
  })

  it('shows which section the question belongs to', () => {
    store.saveDraft(BEFORE_CRYPTO)
    renderAssessment()
    expect(screen.getByText('Crypto', { selector: '[aria-current="step"]' })).toBeTruthy()
    expect(screen.getByText(/Crypto 1 of 1/)).toBeTruthy()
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

  it('lets several sign-in protections be ticked for the email account', () => {
    store.saveDraft({ pm: ['all'] })
    renderAssessment()
    expect(heading()).toBe('What do you need to log in to your main email, besides the password?')
    fireEvent.click(screen.getByRole('checkbox', { name: /code from an app/ }))
    fireEvent.click(screen.getByRole('checkbox', { name: /fingerprint/ }))
    expect(store.loadDraft().email_mfa).toEqual(['app', 'key'])
    // "Nothing" cannot sit next to a real method.
    fireEvent.click(screen.getByRole('checkbox', { name: /Nothing/ }))
    expect(store.loadDraft().email_mfa).toEqual(['none'])
  })

  it('shows more app names on request without picking the answer', () => {
    store.saveDraft({ pm: ['all'] })
    renderAssessment()
    expect(screen.queryByText('Aegis')).toBeNull()
    const card = screen.getByRole('checkbox', { name: /code from an app/ }).parentElement!
    const toggle = card.querySelector('button[aria-expanded]')!
    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Aegis')).toBeTruthy()
    expect(screen.getByText('Microsoft Authenticator')).toBeTruthy()
    expect(store.loadDraft().email_mfa).toBeUndefined()
  })

  it('keeps the question in the address, so Back and refresh stay on it', () => {
    renderAssessment()
    expect(screen.getByTestId('where').textContent).toBe('?q=pm')
    fireEvent.click(screen.getByRole('radio', { name: /some accounts/ }))
    settle()
    expect(screen.getByTestId('where').textContent).toBe('?q=email_mfa')
    // The address holds the question only, never an answer.
    expect(screen.getByTestId('where').textContent).not.toContain('some')
    fireEvent.click(screen.getByRole('link', { name: /Back/ }))
    expect(screen.getByTestId('where').textContent).toBe('?q=pm')
    expect(heading()).toBe('Where do you keep your passwords?')
  })

  it('opens on the question named in the address', () => {
    store.saveDraft({ pm: ['all'], email_mfa: ['app'], sms_money: ['no'] })
    renderAssessment(undefined, '?q=email_mfa')
    expect(heading()).toBe('What do you need to log in to your main email, besides the password?')
  })

  it('gives the answers one tab stop and moves between them with the arrow keys', () => {
    renderAssessment()
    const radios = screen.getAllByRole('radio')
    expect(radios.filter((r) => r.tabIndex === 0)).toHaveLength(1)
    radios[0].focus()
    fireEvent.keyDown(radios[0], { key: 'ArrowDown' })
    expect(document.activeElement).toBe(radios[1])
    expect(radios.filter((r) => r.tabIndex === 0)).toEqual([radios[1]])
  })

  it('opens the plan within three seconds, with Skip there from the start', async () => {
    store.saveDraft({ ...BEFORE_CRYPTO, crypto_holdings: ['none'] })
    renderAssessment()
    fireEvent.click(screen.getByRole('button', { name: /Show my plan/ }))
    expect(screen.getByRole('button', { name: 'Skip' })).toBeTruthy()
    expect(screen.queryByRole('progressbar')).toBeNull()
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3000)
    })
    expect(screen.getByTestId('plan')).toBeTruthy()
  })

  it('does not write a draft when opening edit mode without making changes', () => {
    store.save({ answers: BEFORE_CRYPTO, done: {} })
    renderAssessment({ edit: true })
    expect(store.loadDraft()).toEqual({})
  })

  it('opens an inline plain-words explainer without leaving the question', () => {
    renderAssessment()
    const chip = screen.getByRole('button', { name: /What is Password manager\?/i })
    fireEvent.click(chip)
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(screen.getByText('Quick explainer')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(heading()).toBe('Where do you keep your passwords?')
  })
})
