import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowDownRight, FiDownload } from 'react-icons/fi'

import photo from '../assets/profile.png'
import resume from '../assets/Vamshi_Resume.pdf'
import { marquee, profile, roles } from '../data'
import { ease } from '../motion'

// Letters rise one by one; words stay unbroken so the name only wraps between words.
const Letters = ({ text, delay = 0, className = '' }) => {
  let n = 0
  return (
    <span className={`hero-word ${className}`} aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <React.Fragment key={wi}>
          {wi > 0 && ' '}
          <span className='hero-word-part' aria-hidden='true'>
            {[...word].map((ch) => {
              const i = n++
              return (
                <span className='mask' key={i}>
                  <motion.span
                    className='mask-inner'
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, ease, delay: delay + i * 0.03 }}
                  >
                    {ch}
                  </motion.span>
                </span>
              )
            })}
          </span>
        </React.Fragment>
      ))}
    </span>
  )
}

const RotatingRole = () => {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className='rotator'>
      <AnimatePresence initial={false}>
        <motion.span
          key={roles[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const show = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

const Hero = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  return (
    <section className='hero' id='top' ref={ref}>
      <div className='hero-meta'>
        <motion.span className='mono' {...show(0.5)}>
          <i className='pulse' /> Software Engineer at {profile.company}
        </motion.span>
        <motion.span className='mono' {...show(0.6)}>
          {profile.location}
        </motion.span>
      </div>

      <div className='hero-grid'>
        <motion.h1 className='hero-title' style={{ y: titleY }}>
          <Letters text={profile.firstName} delay={0.1} />
          <Letters text={profile.lastName} delay={0.4} className='hero-word--accent' />
        </motion.h1>

        <motion.figure
          className='hero-photo'
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
        >
          <motion.img src={photo} alt={`${profile.firstName} ${profile.lastName}`} style={{ y: photoY }} />
        </motion.figure>

        <div className='hero-copy'>
          <motion.p className='hero-lede' {...show(0.7)}>
            I build
            <RotatingRole />
            with Python, FastAPI, React, Gemini & Claude.
          </motion.p>

          <motion.div className='hero-actions' {...show(0.85)}>
            <a href='#work' className='btn btn--solid'>
              See my work <FiArrowDownRight />
            </a>
            <a href={resume} download='Vamshi_Krishna_Suthrala_Resume.pdf' className='btn btn--ghost'>
              <span className='hide-sm'>Download résumé</span>
              <span className='show-sm'>Résumé</span>
              <FiDownload />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div className='marquee' {...show(1)}>
        <div className='marquee-track'>
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i}>
              {item} <b>/</b>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
