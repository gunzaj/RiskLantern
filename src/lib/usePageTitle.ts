import { useEffect } from 'react'

const SITE = 'RiskLantern'

// Each route names itself, so tabs, history and screen readers can tell pages
// apart. Pass null to keep the site-wide title from index.html.
export function usePageTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return
    const previous = document.title
    document.title = `${title} · ${SITE}`
    return () => {
      document.title = previous
    }
  }, [title])
}
