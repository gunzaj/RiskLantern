import { HashRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Assessment from './pages/Assessment'
import Plan from './pages/Plan'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </HashRouter>
  )
}
