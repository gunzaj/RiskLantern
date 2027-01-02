import { Suspense, lazy, useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Toaster } from './components/Toaster'
import './styles/motion.css'
import { useLearn } from './i18n'
import { DEMO_ANSWERS } from './content/demo'

const Assessment = lazy(() => import('./pages/Assessment'))
const Plan = lazy(() => import('./pages/Plan'))
const Answers = lazy(() => import('./pages/Answers'))
const Help = lazy(() => import('./pages/Help'))
const Checkup = lazy(() => import('./pages/Checkup'))
const WhatIf = lazy(() => import('./pages/WhatIf'))
const Learn = lazy(() => import('./pages/Learn'))
const LearnTopic = lazy(() => import('./pages/LearnTopic'))
const NotFound = lazy(() => import('./pages/NotFound'))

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

// The Learn pages wait for the explainers in the reader's language, so they
// never show English first and then swap.
function LearnReady({ children }: { children: React.ReactNode }) {
  return useLearn() ? children : <RouteFallback />
}

function RouteFallback() {
  return <div className="min-h-screen" aria-busy="true" />
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/plan" element={<Plan key="plan" />} />
            <Route path="/answers" element={<Answers />} />
            <Route path="/sample" element={<Plan key="sample" demo={DEMO_ANSWERS} />} />
            <Route path="/help" element={<Help />} />
            <Route path="/checkup" element={<Checkup />} />
            <Route path="/whatif" element={<WhatIf />} />
            <Route
              path="/learn"
              element={
                <LearnReady>
                  <Learn />
                </LearnReady>
              }
            />
            <Route
              path="/learn/:id"
              element={
                <LearnReady>
                  <LearnTopic />
                </LearnReady>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Toaster />
      </HashRouter>
    </ErrorBoundary>
  )
}
