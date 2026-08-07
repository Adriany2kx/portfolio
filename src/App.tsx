import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Nav } from './components/Nav'
import { MobileNav } from './components/MobileNav'
import { Intro } from './components/Intro'
import { PageTransition } from './components/PageTransition'
import { MemeCarousel } from './components/MemeCarousel'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { Experience } from './pages/Experience'
import { Tools } from './pages/Tools'
import { Thoughts } from './pages/Thoughts'
import { Secret } from './pages/Secret'
import { useKonamiCode, useBarrelRoll } from './hooks/useEasterEggs'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
        <Route path="/experience" element={<PageTransition><Experience /></PageTransition>} />
        <Route path="/tools" element={<PageTransition><Tools /></PageTransition>} />
        <Route path="/thoughts" element={<PageTransition><Thoughts /></PageTransition>} />
        <Route path="/secret" element={<PageTransition><Secret /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

function EasterEggs() {
  const [showMemes, setShowMemes] = useState(false)

  useKonamiCode(() => setShowMemes(true))
  useBarrelRoll()

  return (
    <AnimatePresence>
      {showMemes && <MemeCarousel onClose={() => setShowMemes(false)} />}
    </AnimatePresence>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem('intro_seen')
  })

  const handleIntroComplete = () => {
    sessionStorage.setItem('intro_seen', 'true')
    setShowIntro(false)
  }

  // Skip intro on any keypress
  useEffect(() => {
    if (!showIntro) return
    const handleKey = () => handleIntroComplete()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [showIntro])

  return (
    <BrowserRouter>
      <EasterEggs />

      <AnimatePresence>
        {showIntro && <Intro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <>
          <a href="#main" className="skip-link">Skip to content</a>
          <Nav />
          <MobileNav />
          <main id="main" className="px-6 py-10 pb-24 md:ml-48 md:px-12 md:py-16 md:pb-16 max-w-[65ch]">
            <AnimatedRoutes />
          </main>
        </>
      )}
    </BrowserRouter>
  )
}

export default App
