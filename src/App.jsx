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

const readTheme = () => {
  try {
    return localStorage.getItem('theme') || 'dark'
  } catch {
    return 'dark'
  }
}

const App = () => {
  const [theme, setTheme] = useState(readTheme)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  // WhatsApp button waits until the hero's own buttons are out of the way.
  const [showFab, setShowFab] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShowFab(y > window.innerHeight * 0.6))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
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
