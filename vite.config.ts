import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

// Local preview serves the same security headers as Cloudflare Pages, so CSP
// breakage shows up locally before deploy.
const cloudflareHeaders = readFileSync(new URL('./public/_headers', import.meta.url), 'utf8')
const securityHeaders = Object.fromEntries(
  cloudflareHeaders
    .split('\n\n')[0]
    .split('\n')
    .slice(1)
    .map((line) => {
      const separator = line.indexOf(':')
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    }),
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // No data: URIs: the CSP only allows fonts from 'self', and Vite would
  // otherwise inline small font subsets.
  build: { assetsInlineLimit: 0 },
  preview: { headers: securityHeaders },
})
