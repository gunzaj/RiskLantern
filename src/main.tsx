import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts are self-hosted so the app makes NO external requests at all. This matters:
// the whole pitch is "your answers never leave your browser", so fetching a font
// from Google on every page load would hand a visitor's IP to a third party and
// contradict the promise. Latin subset only — the app is English-only and this keeps
// the download small.
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/bricolage-grotesque/latin-400.css'
import '@fontsource/bricolage-grotesque/latin-600.css'
import '@fontsource/bricolage-grotesque/latin-800.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-600.css'

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
