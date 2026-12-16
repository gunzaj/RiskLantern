// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Learn from './Learn'
import LearnTopic from './LearnTopic'
import { DEMO_ANSWERS } from '../content/demo'
import { LEARN_TOPICS } from '../content/learn'
import { clearAnswersDraft, save } from '../lib/storage'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

function renderLearn(url = '/learn') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:id" element={<LearnTopic />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Learn library', () => {
  it('lists every explainer grouped by category, with a count', () => {
    renderLearn()
    expect(screen.getByRole('heading', { level: 1, name: 'Plain-words explainers' })).toBeTruthy()
    expect(screen.getByText(`${LEARN_TOPICS.length} explainers`)).toBeTruthy()
    for (const cat of ['Accounts', 'Devices', 'Money', 'Crypto', 'Privacy']) {
      expect(screen.getByRole('heading', { level: 2, name: cat })).toBeTruthy()
    }
    expect(screen.getByRole('link', { name: /Password manager/ })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Seed phrase/ })).toBeTruthy()
  })

  it('filters by search and shows an empty state with a reset', () => {
    renderLearn()
    const input = screen.getByRole('searchbox', { name: 'Search explainers' })
    fireEvent.change(input, { target: { value: 'passkey' } })
    expect(screen.getByText(new RegExp(`of ${LEARN_TOPICS.length} explainers matching`))).toBeTruthy()
    expect(screen.getByRole('link', { name: /Passkeys/ })).toBeTruthy()
    expect(screen.queryByRole('link', { name: /Seed phrase/ })).toBeNull()

    fireEvent.change(input, { target: { value: 'salt' } })
    expect(screen.getByRole('link', { name: /Salting a password/ })).toBeTruthy()

    fireEvent.change(input, { target: { value: 'stuffing' } })
    expect(screen.getByRole('link', { name: /Credential stuffing/ })).toBeTruthy()

    fireEvent.change(input, { target: { value: 'brute force' } })
    expect(screen.getByRole('link', { name: /Brute forcing/ })).toBeTruthy()

    fireEvent.change(input, { target: { value: 'deepfake' } })
    expect(screen.getByRole('link', { name: /AI voice-clone/ })).toBeTruthy()

    fireEvent.change(input, { target: { value: 'stalkerware' } })
    expect(screen.getByRole('link', { name: /Stalkerware/ })).toBeTruthy()

    fireEvent.change(input, { target: { value: 'zzznotfound' } })
    expect(screen.getByRole('heading', { name: /Nothing matches/ })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Clear search and filters' }))
    expect(screen.getByRole('link', { name: /Seed phrase/ })).toBeTruthy()
  })

  it('filters by category and keeps the pressed state', () => {
    renderLearn()
    fireEvent.click(screen.getByRole('button', { name: 'Crypto' }))
    expect(screen.getByRole('button', { name: 'Crypto' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('link', { name: /Hardware wallet/ })).toBeTruthy()
    expect(screen.queryByRole('link', { name: /Phishing/ })).toBeNull()
  })

  it('tags explainers that come up in the plan and offers the check without one', () => {
    renderLearn()
    expect(screen.getByRole('link', { name: 'Take the 3-minute check' })).toBeTruthy()
    cleanup()

    clearAnswersDraft()
    save({ answers: DEMO_ANSWERS, done: {} })
    renderLearn()
    expect(screen.queryByRole('link', { name: 'Take the 3-minute check' })).toBeNull()
    expect(screen.getAllByText('In your plan').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Your plan' })).toBeTruthy()
  })
})

describe('Learn topic page', () => {
  it('shows the explainer sections, tools, plan task and related topics', () => {
    save({ answers: DEMO_ANSWERS, done: {} })
    renderLearn('/learn/password-manager')
    expect(screen.getByRole('heading', { level: 1, name: 'Password manager' })).toBeTruthy()
    for (const heading of [
      'In simple words',
      'How to start',
      'What it helps with',
      'What it doesn’t do',
      'Words you’ll hear',
      'Tools that do this',
      'Where this shows up in your plan',
      'See also',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeTruthy()
    }
    expect(screen.getByRole('link', { name: /Start using a password manager/ }).getAttribute('href')).toBe(
      '/plan?task=password-manager',
    )
    expect(screen.getByRole('link', { name: /Bitwarden/ }).getAttribute('href')).toBe('https://bitwarden.com')
  })

  it('explains salting a password and links it to the plan task', () => {
    save({ answers: { pm: ['all'] }, done: {} })
    renderLearn('/learn/password-salting')
    expect(screen.getByRole('heading', { level: 1, name: 'Salting a password' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Add a secret salt to your key passwords/ }).getAttribute('href')).toBe(
      '/plan?task=password-salt',
    )
  })

  it('links the sessions topic to the recovery task', () => {
    save({ answers: { email_mfa: ['app'] }, done: {} })
    renderLearn('/learn/sessions')
    expect(screen.getByRole('heading', { level: 1, name: 'Sessions & connected apps' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Check how you would get back into your email/ })).toBeTruthy()
  })

  it('links the browser extensions topic to the official apps task', () => {
    save({ answers: { at_risk: ['yes'], worries: ['malware'] }, done: {} })
    renderLearn('/learn/browser-extensions')
    expect(screen.getByRole('heading', { level: 1, name: 'Browser extensions' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Only install apps from official stores/ })).toBeTruthy()
  })

  it('shows a friendly not-found page for an unknown id', () => {
    renderLearn('/learn/nope')
    expect(screen.getByRole('heading', { name: 'Explainer not found' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'All explainers' }).getAttribute('href')).toBe('/learn')
  })
})
