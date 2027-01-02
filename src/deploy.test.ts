// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import cloudflareHeaders from '../public/_headers?raw'
import cloudflareRedirects from '../public/_redirects?raw'
import indexHtml from '../index.html?raw'
import { SITE_URL } from './lib/site'

function parseHeaders(source: string): Record<string, Record<string, string>> {
  const rules: Record<string, Record<string, string>> = {}
  let current = ''
  for (const line of source.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    if (!/^\s/.test(line)) {
      current = line.trim()
      rules[current] = {}
    } else {
      const separator = line.indexOf(':')
      expect(separator).toBeGreaterThan(0)
      expect(rules[current]).toBeDefined()
      rules[current][line.slice(0, separator).trim()] = line.slice(separator + 1).trim()
    }
  }
  return rules
}

describe('deploy config', () => {
  // Cloudflare Pages is the only host. The headers are spelled out here, so a
  // loosened policy has to be changed in two places on purpose.
  it('serves strict security headers and caches hashed assets on Cloudflare Pages', () => {
    const rules = parseHeaders(cloudflareHeaders)
    expect(rules['/*']).toEqual({
      'Content-Security-Policy':
        "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
      'X-Frame-Options': 'DENY',
    })
    expect(rules['/assets/*']).toEqual({
      'Cache-Control': 'public, max-age=31536000, immutable',
    })
  })

  it('uses Cloudflare Pages native SPA fallback without rewriting static assets', () => {
    const active = cloudflareRedirects
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
    expect(active).toEqual([])
  })

  it('uses the Cloudflare Pages URL and light-mode metadata', () => {
    const doc = new DOMParser().parseFromString(indexHtml, 'text/html')
    const content = (selector: string) => doc.querySelector(selector)?.getAttribute('content')
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL)
    expect(content('meta[property="og:url"]')).toBe(SITE_URL)
    expect(content('meta[property="og:image"]')).toBe(SITE_URL + 'og.png')
    expect(content('meta[name="twitter:image"]')).toBe(SITE_URL + 'og.png')
    expect(content('meta[name="color-scheme"]')).toBe('light')
    const themes = [...doc.querySelectorAll('meta[name="theme-color"]')]
    expect(themes.map((m) => m.getAttribute('content'))).toEqual(['#f8f6f0'])
    expect(themes[0].hasAttribute('media')).toBe(false)
  })
})
