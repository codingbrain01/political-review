import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import AquinoReport from './pages/AquinoReport'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/review/aquino-1986-1992" element={<AquinoReport />} />
    </Routes>
  )
}
