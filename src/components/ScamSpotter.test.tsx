// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ScamSpotter } from './ScamSpotter'

afterEach(cleanup)

describe('ScamSpotter', () => {
  it('gives immediate feedback, tracks score, and resets cleanly', () => {
    render(<ScamSpotter />)
    expect(screen.getByRole('heading', { name: /spot the scam/i })).toBeTruthy()

    const scamButtons = screen.getAllByRole('button', { name: 'Scam' })
    const safeButtons = screen.getAllByRole('button', { name: 'Safe' })

    // q1 is Scam, q2 is Scam, q3 is Safe
    fireEvent.click(scamButtons[0])
    expect(screen.getByText('Spot on.')).toBeTruthy()
    expect(screen.getByText('1 of 3 spotted')).toBeTruthy()

    fireEvent.click(safeButtons[1])
    expect(screen.getByText('Watch out.')).toBeTruthy()
    expect(screen.getByText('1 of 3 spotted')).toBeTruthy()

    fireEvent.click(safeButtons[2])
    expect(screen.getByText('2 of 3 spotted')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(screen.queryByText(/spotted/)).toBeNull()
  })
})
