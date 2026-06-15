import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import StrategyPage from './pages/StrategyPage'
import PreLaunchPage from './pages/PreLaunchPage'
import LaunchPhasePage from './pages/LaunchPhasePage'
import OngoingPage from './pages/OngoingPage'
import TechniquesPage from './pages/TechniquesPage'

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', background: '#0a0a0f', color: '#f0ece8' }}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/strategy" element={<StrategyPage />} />
            <Route path="/pre-launch" element={<PreLaunchPage />} />
            <Route path="/launch" element={<LaunchPhasePage />} />
            <Route path="/ongoing" element={<OngoingPage />} />
            <Route path="/techniques" element={<TechniquesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
