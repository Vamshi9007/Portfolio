import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { intro, stats } from '../data'
import { Counter, FadeUp, SectionHead } from './ui'

// Each word brightens as the paragraph scrolls through the viewport.
const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <span className='scrub-word'>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

const About = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = intro.split(' ')

  return (
    <section className='section about' id='about'>
      <SectionHead index='01' label='About' title='Software that reads' accent='the hard stuff.' />

      <p className='scrub' ref={ref}>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>

      <div className='stats'>
        {stats.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.12} className='stat'>
            <div className='stat-value'>
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <p>{s.label}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

export default About
