import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ease } from '../motion'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['contact', 'Contact'],
]

const Navbar = ({ theme, setTheme }) => {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 200 && !open)
    setScrolled(y > 40)
  })

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease }}
      >
        <a href='#top' className='logo' aria-label='Back to top'>
          VKS<span>.</span>
        </a>

        <ul className='nav-links'>
          {links.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className='mono'>0{i + 1}</span>
                <span className='nav-roll' data-text={label}>
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className='nav-actions'>
          <button
            className='theme-toggle'
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <motion.span className='theme-knob' layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
          </button>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label='Menu' aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className='mobile-menu'
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease }}
          >
            {links.map(([id, label], i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }}
              >
                <span className='mono'>0{i + 1}</span>
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
