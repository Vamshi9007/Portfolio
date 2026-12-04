import { useEffect, useState } from 'react'
import { MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Credentials from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { profile } from './data'
import './App.css'

// Light is the default. Dark is used only if the visitor chose it with the toggle.
// (The key is 'theme-choice' because the older 'theme' key was saved automatically for everyone.)
const THEME_KEY = 'theme-choice'

const readTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const App = () => {
  const [theme, setThemeState] = useState(readTheme)
  // Called only by the toggle, so the choice is remembered only when the visitor makes one.
  const setTheme = (next) => {
    setThemeState(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  }
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  // WhatsApp button waits until the hero's own buttons are out of the way.
  const [showFab, setShowFab] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShowFab(y > window.innerHeight * 0.6))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <MotionConfig reducedMotion='user'>
      <motion.div className='scroll-progress' style={{ scaleX: progress }} />

      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />

      <motion.a
        href={profile.whatsapp}
        className='whatsapp-float'
        target='_blank'
        rel='noreferrer'
        aria-label='Chat on WhatsApp'
        initial={{ scale: 0 }}
        animate={{ scale: showFab ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <FaWhatsapp />
      </motion.a>
    </MotionConfig>
  )
}

export default App
