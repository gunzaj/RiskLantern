import { describe, expect, it } from 'vitest'
import { linkify } from './linkify'

const hibp = { name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com' }
const aegis = { name: 'Aegis (Android)', url: 'https://getaegis.app' }

describe('linkify', () => {
  it('links a tool by its domain', () => {
    expect(linkify('Open haveibeenpwned.com.', [hibp])).toEqual([
      { text: 'Open ' },
      { text: 'haveibeenpwned.com', url: 'https://haveibeenpwned.com' },
      { text: '.' },
    ])
  })

  it('links a tool by its name without the parenthetical', () => {
    expect(linkify('Install Aegis or 2FAS', [aegis])[1]).toEqual({
      text: 'Aegis',
      url: 'https://getaegis.app',
    })
  })

  it('links only the first mention and leaves other text alone', () => {
    const segs = linkify('Aegis, then Aegis again', [aegis])
    expect(segs.filter((s) => s.url)).toHaveLength(1)
    expect(segs.map((s) => s.text).join('')).toBe('Aegis, then Aegis again')
  })

  it('returns plain text when no tool is mentioned', () => {
    expect(linkify('Nothing here', [hibp])).toEqual([{ text: 'Nothing here' }])
  })
})
