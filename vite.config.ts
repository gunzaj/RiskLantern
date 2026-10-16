import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import vercel from './vercel.json' with { type: 'json' }

// `vite preview` serves the same security headers as production, so CSP
// breakage shows up locally before deploy.
const securityHeaders = Object.fromEntries(
  vercel.headers[0].headers.map(({ key, value }) => [key, value]),
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // No data: URIs: the CSP only allows fonts from 'self', and Vite would
  // otherwise inline small font subsets.
  build: { assetsInlineLimit: 0 },
  preview: { headers: securityHeaders },
})
