import { describe, expect, it } from 'vitest'
import netlifyToml from '../netlify.toml?raw'
import vercel from '../vercel.json'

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
})
