// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Checkup from './Checkup'
import * as store from '../lib/storage'
import { DEMO_ANSWERS } from '../content/demo'
import { buildPlan } from '../lib/engine'
import { isActionDone } from '../lib/progress'

function renderCheckup() {
  return render(
    <MemoryRouter initialEntries={['/checkup']}>
      <Routes>
        <Route path="/checkup" element={<Checkup />} />
        <Route path="/assessment" element={<p>assessment</p>} />
        <Route path="/plan" element={<p>plan</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

const $ = (sel: string) => document.querySelector(sel) as HTMLElement | null
const topic = () => $('[data-checkup-topic]')?.getAttribute('data-checkup-topic')
const pick = (v: 'same' | 'changed') => fireEvent.click($(`[data-checkup-choice="${v}"]`)!)
const next = () => fireEvent.click($('[data-checkup-next]')!)

describe('Check-up', () => {
  beforeEach(() => {
    localStorage.clear()
    store.save({ answers: DEMO_ANSWERS, done: {} }, Date.now() - 100 * 24 * 60 * 60 * 1000)
  })
  afterEach(cleanup)

  it('sends someone with no plan to the assessment', () => {
    localStorage.clear()
    renderCheckup()
    expect(screen.getByText('assessment')).toBeTruthy()
  })

  it('asks at most six questions, skips what does not apply, and ends with "Nothing to do"', () => {
    renderCheckup()
    const asked: string[] = []
    while (topic()) {
      asked.push(topic()!)
      expect($('[data-checkup-next]')).toHaveProperty('disabled', true)
      pick('same')
      next()
    }
    // No crypto in this plan, so that question is left out.
    expect(asked).toEqual(['accounts', 'devices', 'money', 'incidents', 'life'])
    expect(asked.length).toBeLessThanOrEqual(6)
    expect($('[data-checkup-result]')!.getAttribute('data-checkup-result')).toBe('nothing')
    expect(screen.getByText('Nothing to do. Your plan still fits.')).toBeTruthy()
    const saved = store.load()
    expect(Date.now() - saved.checkedAt!).toBeLessThan(5000)
    expect(store.checkupDue(saved)).toBe(false)
    expect(saved.answers).toEqual(DEMO_ANSWERS)
  })

  it('ends with a plain diff when something changed', () => {
    renderCheckup()
    pick('changed')
    // "Where do you keep your passwords?": now a manager for everything.
    fireEvent.click(screen.getByRole('radio', { name: /In a password manager, for all my accounts/ }))
    next()
    while (topic()) {
      pick('same')
      next()
    }
    expect($('[data-checkup-result]')!.getAttribute('data-checkup-result')).toBe('changed')
    expect(screen.getByText('Ticked off')).toBeTruthy()
    const saved = store.load()
    expect(saved.answers.pm).toEqual(['all'])
    const plan = buildPlan(saved.basis, 'en', { done: saved.done })
    expect(isActionDone(plan.actions.find((a) => a.id === 'password-manager')!, saved.done)).toBe(true)
  })

  it('opens a new topic by itself when an answer creates questions that must be answered', () => {
    renderCheckup()
    pick('same')
    next()
    pick('same')
    next()
    expect(topic()).toBe('money')
    pick('changed')
    fireEvent.click(screen.getByRole('checkbox', { name: /Crypto: Bitcoin, Ethereum/ }))
    next()
    // Holding crypto is new, so its questions cannot be waved through.
    expect(topic()).toBe('crypto')
    expect($('[data-checkup-choice="same"]')).toHaveProperty('disabled', true)
    expect($('[data-checkup-next]')).toHaveProperty('disabled', true)
    expect(screen.getByText('Pick an answer for each question above first.')).toBeTruthy()
  })

  it('keeps a check-up that was left midway, and clears the draft once it is finished', () => {
    const first = renderCheckup()
    pick('changed')
    fireEvent.click(screen.getByRole('radio', { name: /In a password manager, for all my accounts/ }))
    next()
    expect(topic()).toBe('devices')
    first.unmount()
    // Nothing is saved to the plan until the check-up is finished.
    expect(store.load().answers.pm).toEqual(['some'])

    renderCheckup()
    expect(topic()).toBe('devices')
    expect(store.loadCheckupDraft()!.answers.pm).toEqual(['all'])
    while (topic()) {
      pick('same')
      next()
    }
    expect(store.load().answers.pm).toEqual(['all'])
    expect(store.loadCheckupDraft()).toBeNull()
  })
})
