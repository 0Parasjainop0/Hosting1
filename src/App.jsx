import { useState, useEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HostingTypes from './components/HostingTypes'
import Calculator from './components/Calculator'
import Pricing from './components/Pricing'
import NodeStats from './components/NodeStats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [authModal, setAuthModal] = useState({ open: false, mode: 'signin' })

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  const openAuth = (mode = 'signin') => setAuthModal({ open: true, mode })
  const closeAuth = () => setAuthModal({ open: false, mode: 'signin' })

  return (
    <AuthProvider>
      <Preloader visible={loading} />
      <div className={`app ${loading ? 'hidden' : 'visible'}`}>
        <div className="bg-animation">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          <div className="particles">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 20}s`
              }}></div>
            ))}
          </div>
          <div className="grid-overlay"></div>
        </div>
        <Navbar onLogin={() => openAuth('signin')} onSignup={() => openAuth('signup')} />
        <Hero onGetStarted={() => openAuth('signup')} />
        <HostingTypes />
        <Calculator />
        <Pricing />
        <NodeStats />
        <Contact />
        <Footer />
      </div>
      <AuthModal isOpen={authModal.open} onClose={closeAuth} initialMode={authModal.mode} />
    </AuthProvider>
  )
}

export default App
