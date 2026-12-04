import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { ease } from '../motion'

// Slides a line of text up from behind a mask.
export const MaskLine = ({ children, delay = 0, className = '', as = 'span' }) => {
  const Tag = motion[as]
  return (
    <span className={`mask ${className}`}>
      <Tag
        className='mask-inner'
        initial={{ y: '110%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </Tag>
    </span>
  )
}

export const FadeUp = ({ children, delay = 0, className = '', y = 30 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10% 0px' }}
    transition={{ duration: 0.8, ease, delay }}
  >
    {children}
  </motion.div>
)

export const SectionHead = ({ index, label, title, accent }) => (
  <header className='section-head'>
    <FadeUp className='section-label' y={12}>
      <span className='mono'>{index}</span>
      <motion.span
        className='section-bar'
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease, delay: 0.15 }}
      />
      <span className='mono'>{label}</span>
    </FadeUp>
    <h2 className='section-title'>
      <MaskLine>{title}</MaskLine>
      {accent && (
        <MaskLine delay={0.08}>
          <em>{accent}</em>
        </MaskLine>
      )}
    </h2>
  </header>
)

export const Counter = ({ to, suffix = '' }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {String(value).padStart(2, '0')}
      {suffix}
    </span>
  )
}
