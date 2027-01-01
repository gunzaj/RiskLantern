// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import netlifyToml from '../netlify.toml?raw'
import cloudflareHeaders from '../public/_headers?raw'
import cloudflareRedirects from '../public/_redirects?raw'
import indexHtml from '../index.html?raw'
import vercel from '../vercel.json'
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
  it('serves the same security headers on Netlify and Vercel', () => {
    const vercelHeaders = Object.fromEntries(
      vercel.headers[0].headers.map(({ key, value }) => [key, value]),
    )
    const netlifyHeaders = Object.fromEntries(
      [...netlifyToml.split('[headers.values]')[1].matchAll(/^\s*([\w-]+) = "(.*)"$/gm)].map(
        ([, key, value]) => [key, value],
      ),
    )
    expect(netlifyHeaders).toEqual(vercelHeaders)
    expect(vercelHeaders['Content-Security-Policy']).toContain("frame-ancestors 'none'")
  })

  it('preserves security headers and caches hashed assets on Cloudflare Pages', () => {
    const rules = parseHeaders(cloudflareHeaders)
    const existing = Object.fromEntries(
      vercel.headers[0].headers.map(({ key, value }) => [key, value]),
    )
    expect(rules['/*']).toEqual({ ...existing, 'X-Frame-Options': 'DENY' })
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
