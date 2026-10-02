import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import Assessment from './pages/Assessment'
import Plan from './pages/Plan'
import ActionDetail from './pages/ActionDetail'
import { DEMO_ANSWERS } from './content/demo'

// SPA route changes don't reset scroll on their own, so navigating from deep
// in the plan list lands the detail page at the same scroll offset. Every
// route change starts at the top instead.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/sample" element={<Plan demo={DEMO_ANSWERS} />} />
        <Route path="/action/:id" element={<ActionDetail />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </HashRouter>
  )
}
