// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Landing from './Landing'
import WhatIf from './WhatIf'
import * as store from '../lib/storage'
import { DEMO_ANSWERS } from '../content/demo'

beforeAll(() => {
  Element.prototype.scrollIntoView = () => {}
})

const renderStory = (path = '/whatif') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <WhatIf />
    </MemoryRouter>,
  )
const $ = (sel: string) => document.querySelector(sel) as HTMLElement | null
const $$ = (sel: string) => [...document.querySelectorAll(sel)] as HTMLElement[]
const walk = () => {
  while ($('[data-story-next]')) fireEvent.click($('[data-story-next]')!)
}
const outcomes = () => Object.fromEntries($$('[data-moment]').map((el) => [el.getAttribute('data-moment'), el.getAttribute('data-outcome')]))

describe('"Your phone is stolen tonight"', () => {
  beforeEach(() => localStorage.clear())
  afterEach(cleanup)

  it('reveals one moment at a time and ends with one next step', () => {
    store.save({ answers: DEMO_ANSWERS, done: {} })
    renderStory()
    expect($$('[data-moment]')).toHaveLength(1)
    expect($('[data-story-end]')).toBeNull()
    fireEvent.click($('[data-lock="yes"]')!)
    fireEvent.click($('[data-story-next]')!)
    expect($$('[data-moment]')).toHaveLength(2)
    walk()
    expect($$('[data-moment]')).toHaveLength(5)
    expect($('[data-story-end]')).toBeTruthy()
    // Each outcome is words and a mark, and there are no countdowns or odds.
    for (const label of $$('[data-outcome-label]')) {
      expect(label.querySelector('svg')).toBeTruthy()
      expect(label.textContent!.length).toBeGreaterThan(5)
    }
    expect(document.body.textContent).not.toMatch(/\d+\s?%|seconds left/)
    expect(screen.getByText(/^Start with this:/)).toBeTruthy()
    // And, for the day it really happens, the way to the actual guide.
    expect($('[data-story-guide]')!.getAttribute('href')).toBe('/help?guide=lost-phone')
  })

  it('keeps the screen-lock answer in this browser, and wipes it with everything else', () => {
    renderStory()
    fireEvent.click($('[data-lock="no"]')!)
    expect(store.loadStory()).toEqual({ screenLock: 'no' })
    store.clear()
    expect(store.loadStory()).toEqual({})
  })

  it('does not call email "stopped" while the phone has no lock, and links the lock task first', () => {
    // The sample plan has a second lock on email.
    store.save({ answers: DEMO_ANSWERS, done: {} })
    renderStory()
    fireEvent.click($('[data-lock="yes"]')!)
    walk()
    expect(outcomes().email).toBe('habit')
    cleanup()

    renderStory()
    fireEvent.click($('[data-lock="no"]')!)
    walk()
    expect(outcomes().lock).toBe('task')
    expect(outcomes().email).toBe('task')
    const email = $('[data-moment="email"]')!
    expect(email.textContent).toMatch(/no screen lock is already signed in/)
    expect(email.querySelector('[data-story-task]')!.getAttribute('href')).toBe('/plan?task=screen-lock')
    expect($('[data-story-end] a')!.getAttribute('href')).toBe('/plan?task=screen-lock')
  })

  it('tells the sample plan\'s story from the sample, and touches nothing of the visitor\'s own', () => {
    renderStory('/whatif?sample=1')
    expect(screen.queryByText(/You have no plan yet/)).toBeNull()
    fireEvent.click($('[data-lock="no"]')!)
    walk()
    // The sample has a second lock on email; its tasks open in the sample plan.
    expect(outcomes().email).toBe('task')
    expect($('[data-story-task]')!.getAttribute('href')).toBe('/sample?task=screen-lock')
    expect(store.loadStory()).toEqual({})
    expect(Object.keys(store.load().answers)).toHaveLength(0)
  })

  it('can be found from the landing page, without a plan', () => {
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>,
    )
    expect($('[data-landing-story]')!.getAttribute('href')).toBe('/whatif')
  })

  it('works without a plan and points to the assessment', () => {
    renderStory()
    expect(screen.getByText(/You have no plan yet/)).toBeTruthy()
    fireEvent.click($('[data-lock="yes"]')!)
    walk()
    expect(outcomes().lock).toBe('habit')
    expect(outcomes().email).toBe('open')
    expect($('[data-story-end] a')!.getAttribute('href')).toBe('/assessment')
  })
})
