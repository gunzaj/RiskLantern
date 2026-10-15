import { HashRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Assessment from './pages/Assessment'
import Plan from './pages/Plan'
import ActionDetail from './pages/ActionDetail'
import NotFound from './pages/NotFound'
import { ErrorBoundary } from './components/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/action/:id" element={<ActionDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </ErrorBoundary>
  )
}
