import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts are self-hosted so the app makes NO external requests at all. This matters:
// the whole pitch is "your answers never leave your browser", so fetching a font
// from Google on every page load would hand a visitor's IP to a third party and
// contradict the promise. Latin subset only: it covers English and the Western
// European languages the app speaks (German, Spanish, French, Portuguese, Italian,
// accents and ß included) and keeps the download small. A language outside that
// range would need its own subset here.
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/bricolage-grotesque/latin-600.css'
import '@fontsource/bricolage-grotesque/latin-700.css'
import '@fontsource/bricolage-grotesque/latin-800.css'

import './index.css'
import App from './App.tsx'
import { initLocale } from './i18n'
import { initTheme } from './lib/theme'

initTheme()
// Remove the motion override saved by earlier versions.
try {
  localStorage.removeItem('risklantern.motion')
} catch {
  // Storage can be unavailable; motion only depends on the browser preference.
}

// Load the visitor's language first so the page never flashes English before
// switching. A failed load falls back to English inside initLocale.
void initLocale().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
