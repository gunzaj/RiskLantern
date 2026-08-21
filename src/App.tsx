import { HashRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Assessment from './pages/Assessment'
import Plan from './pages/Plan'
import Coldcard from './pages/Coldcard'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/coldcard" element={<Coldcard />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </HashRouter>
  )
}
