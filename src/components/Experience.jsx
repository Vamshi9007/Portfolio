import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { experience } from '../data'
import { FadeUp, SectionHead } from './ui'

const Experience = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })

  return (
    <section className='section experience' id='experience'>
      <SectionHead index='03' label='Experience' title='Where I’ve' accent='been.' />

      <div className='timeline' ref={ref}>
        <div className='timeline-track'>
          <motion.div className='timeline-fill' style={{ scaleY: scrollYProgress }} />
        </div>

        {experience.map((job, i) => (
          <FadeUp key={job.company} delay={0.05} className='job'>
            <motion.span
              className={`job-dot ${job.current ? 'is-current' : ''}`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '-30% 0px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            />
            <div className='job-when'>
              <span className='mono'>{job.period}</span>
              <span className='job-place'>{job.place}</span>
              {job.current && <span className='tag-now mono'>Now</span>}
            </div>
            <div className='job-body'>
              <h3>{job.role}</h3>
              <p className='job-company'>{job.company}</p>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <span className='job-index mono' aria-hidden='true'>
              {String(experience.length - i).padStart(2, '0')}
            </span>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

export default Experience
