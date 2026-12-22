import { useLayoutEffect } from 'react'
import Arena from './components/Arena'
import BootScreen from './components/BootScreen'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import LampToggle from './components/LampToggle'
import Navbar from './components/Navbar'
import ParticleField from './components/ParticleField'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Terminal from './components/Terminal'
import { ThemeProvider } from './context/ThemeContext'

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

export default function App() {
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    scrollToTop()

    const later = [0, 50, 200].map((ms) => window.setTimeout(scrollToTop, ms))
    function onReady() {
      scrollToTop()
    }
    window.addEventListener('load', onReady)
    window.addEventListener('pageshow', onReady)
    return () => {
      later.forEach(clearTimeout)
      window.removeEventListener('load', onReady)
      window.removeEventListener('pageshow', onReady)
    }
  }, [])

  return (
    <ThemeProvider>
      <ParticleField />
      <BootScreen />
      <LampToggle />
      <Navbar />
      <main>
        <Hero />
        <Terminal />
        <Experience />
        <Projects />
        <Skills />
        <Arena />
        <Education />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
