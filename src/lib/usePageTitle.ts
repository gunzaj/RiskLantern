import { useEffect } from 'react'
import { t } from '../i18n'

const SITE = 'RiskLantern'

// Each route names itself, so tabs, history and screen readers can tell pages
// apart. Pass null to keep the site-wide title. Callers pass an already
// translated title, so a language switch re-runs this and retitles the tab.
export function usePageTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return
    document.title = `${title} · ${SITE}`
    // Leaving the page restores the site title in the language now in use,
    // not the one the page was opened in.
    return () => {
      document.title = t('meta.title')
    }
  }, [title])
}
