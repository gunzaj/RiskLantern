// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TaskSheet } from './TaskSheet'
import { subtaskKey } from '../lib/progress'
import type { PlannedAction } from '../lib/types'

const action: PlannedAction = {
  id: 'demo',
  title: 'Start using a password manager',
  category: 'accounts',
  threats: ['phishing'],
  effort: 2,
  reduction: 0.8,
  time: '~10 minutes',
  minutes: 10,
  why: 'Reused passwords break everything.',
  steps: ['Pick one: Bitwarden.', 'Install it.'],
  subtasks: ['Open Bitwarden.', 'Create an account.'],
  tools: [{ name: 'Bitwarden', url: 'https://bitwarden.com', note: 'Open source.', tags: ['Free'], pick: true }],
  need: 'A pen and your phone.',
  learn: [{ q: 'What is a password manager?', a: 'A locked vault.' }],
  lookFor: ['Open source'],
  warning: 'Write the master password on paper.',
  milestone: 'today',
  points: 100,
  badges: [],
}

afterEach(cleanup)

function setup(overrides: Partial<Parameters<typeof TaskSheet>[0]> = {}) {
  const props = {
    action,
    actions: [action],
    done: {},
    onClose: vi.fn(),
    onSetSubtask: vi.fn(),
    onSetDone: vi.fn(),
    onOpenOther: vi.fn(),
    ...overrides,
  }
  render(
    <MemoryRouter>
      <TaskSheet {...props} />
    </MemoryRouter>,
  )
  return props
}

describe('TaskSheet', () => {
  it('renders the guidance sections', () => {
    setup()
    expect(screen.getByRole('dialog', { name: action.title })).toBeTruthy()
    for (const t of ['Why this matters', 'New to this?', 'Tools', 'Step by step', 'Defends against']) {
      expect(screen.getByText(t)).toBeTruthy()
    }
    expect(screen.getByText('Good first pick')).toBeTruthy()
    expect(screen.getByText('How to spot a trustworthy one')).toBeTruthy()
    expect(screen.getByText(/A pen and your phone/)).toBeTruthy()
  })

  it('toggles a step', () => {
    const p = setup()
    fireEvent.click(screen.getAllByRole('checkbox')[1])
    expect(p.onSetSubtask).toHaveBeenCalledWith(action, 1, true)
  })

  it('unchecks a ticked step', () => {
    const p = setup({ done: { [subtaskKey('demo', 0)]: true } })
    fireEvent.click(screen.getAllByRole('checkbox')[0])
    expect(p.onSetSubtask).toHaveBeenCalledWith(action, 0, false)
  })

  it('keeps focus where it is when the parent re-renders with a new onClose', () => {
    const base = { action, actions: [action], done: {}, onSetSubtask: vi.fn(), onSetDone: vi.fn(), onOpenOther: vi.fn() }
    const { rerender } = render(<TaskSheet {...base} onClose={() => {}} />)
    const close = screen.getByRole('button', { name: 'Close' })
    close.focus()
    rerender(<TaskSheet {...base} done={{ [subtaskKey('demo', 0)]: true }} onClose={() => {}} />)
    expect(document.activeElement).toBe(close)
  })

  it('closes on Escape', () => {
    const p = setup()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(p.onClose).toHaveBeenCalled()
  })

  it('opens a quick explainer inside the sheet and closes only it on Escape', () => {
    const p = setup({ action: { ...action, id: 'password-manager' }, actions: [{ ...action, id: 'password-manager' }] })
    const chip = screen.getByRole('button', { name: 'What is Password manager?' })
    fireEvent.click(chip)
    expect(screen.getByRole('dialog', { name: 'Password manager' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Read the full explainer' }).getAttribute('href')).toBe(
      '/learn/password-manager',
    )

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Password manager' })).toBeNull()
    expect(p.onClose).not.toHaveBeenCalled()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(p.onClose).toHaveBeenCalled()
  })

  it('marks done with a toggle that keeps its label', () => {
    const p = setup()
    const toggle = screen.getByRole('button', { name: 'Done' })
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(toggle)
    expect(p.onSetDone).toHaveBeenCalledWith(action, true)
  })

  it('shows the toggle pressed once the task is done, and un-does on a second press', () => {
    const p = setup({ done: { [subtaskKey('demo', 0)]: true, [subtaskKey('demo', 1)]: true, demo: true } })
    const toggle = screen.getByRole('button', { name: 'Done' })
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(toggle)
    expect(p.onSetDone).toHaveBeenCalledWith(action, false)
  })

  it('offers a Next task button that steps to the next unfinished task', () => {
    const second: PlannedAction = { ...action, id: 'second', title: 'Second task' }
    const p = setup({ actions: [action, second] })
    const next = screen.getByRole('button', { name: 'Next task' })
    fireEvent.click(next)
    expect(p.onOpenOther).toHaveBeenCalledWith('second')
  })
})
