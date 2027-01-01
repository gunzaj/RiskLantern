// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TaskDetail } from './TaskDetail'
import { RECS } from '../content/recommendations'
import { setLocale, type LocalePack } from '../i18n'
import { en } from '../i18n/locales/en'
import de from '../i18n/locales/de'
import es from '../i18n/locales/es'
import fr from '../i18n/locales/fr'
import pt from '../i18n/locales/pt'
import itLocale from '../i18n/locales/it'
import { buildReportHtml } from '../lib/export'
import type { PlannedAction, PlanResult } from '../lib/types'

const locales = [
  ['en', en, 'Note: the maker of RiskLantern works at Trezor.'],
  ['de', (de as LocalePack).ui, 'Hinweis: Der Entwickler von RiskLantern arbeitet bei Trezor.'],
  ['es', (es as LocalePack).ui, 'Nota: el creador de RiskLantern trabaja en Trezor.'],
  ['fr', (fr as LocalePack).ui, 'Remarque\u202f: le créateur de RiskLantern travaille chez Trezor.'],
  ['pt', (pt as LocalePack).ui, 'Nota: o criador do RiskLantern trabalha na Trezor.'],
  ['it', (itLocale as LocalePack).ui, 'Nota: il creatore di RiskLantern lavora in Trezor.'],
] as const

const hardwareWallet = RECS.find((r) => r.id === 'get-hww')!

function planned(rec = hardwareWallet): PlannedAction {
  return { ...rec, milestone: 'today', points: 100, badges: [] }
}

function show(action: PlannedAction) {
  return render(
    <MemoryRouter>
      <TaskDetail action={action} done={{}} blockers={[]} onSetSubtask={vi.fn()} onOpenOther={vi.fn()} />
    </MemoryRouter>,
  )
}

afterEach(async () => {
  cleanup()
  await setLocale('en')
})

describe('Trezor disclosure', () => {
  it('does not mark Trezor as a recommended pick', () => {
    const trezor = RECS.flatMap((r) => r.tools ?? []).filter(
      (tool) => tool.name === 'Trezor' || tool.url === 'https://trezor.io',
    )
    expect(trezor.length).toBeGreaterThan(0)
    for (const tool of trezor) expect(tool.pick).not.toBe(true)
    expect(hardwareWallet.tools?.some((tool) => tool.pick)).toBe(false)
  })

  it.each(locales)('shows the translated disclosure in %s', async (locale, ui, expected) => {
    expect(ui['task.trezorDisclosure']).toBe(expected)
    expect(expected).not.toContain('\u2014')
    await setLocale(locale)
    const action = planned()
    show(action)
    expect(screen.getByText(expected.replace(/\s+/g, ' ').trim())).toBeTruthy()
    const link = screen.getAllByRole('link').find((el) => el.getAttribute('href') === 'https://trezor.io')
    expect(link).toBeTruthy()
    expect(link!.textContent).not.toContain(ui['task.goodPick'])

    const plan: PlanResult = {
      tier: 0,
      tierName: 'Everyday',
      tierSummary: '',
      personas: [],
      threats: [],
      actions: [action],
      urgentActions: [],
      worries: [],
      covered: [],
      skipped: [],
      moreCount: 0,
      extras: [],
      protections: [],
      skipAdvice: [],
      reveal: { kind: 'top', risk: '' },
      seedFollowUp: false,
      noStep: {},
    }
    const doc = new DOMParser().parseFromString(buildReportHtml(plan, {}, Date.now(), locale), 'text/html')
    expect(doc.body.textContent).toContain(expected)
    cleanup()

    const other = RECS.find((r) => r.id !== 'get-hww' && r.tools?.some((tool) => tool.pick))!
    show(planned(other))
    expect(screen.queryByText(expected.replace(/\s+/g, ' ').trim())).toBeNull()
    expect(screen.getAllByText(ui['task.goodPick']).length).toBeGreaterThan(0)
  })
})
