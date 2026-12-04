import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { certifications, education } from '../data'
import { FadeUp, SectionHead } from './ui'

const Credentials = () => (
  <section className='section credentials' id='credentials'>
    <SectionHead index='05' label='Education & certificates' title='Learning,' accent='on record.' />

    <div className='cred-grid'>
      <FadeUp className='cred-card cred-card--edu'>
        <span className='mono cred-kind'>Degree · {education.period}</span>
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <div className='cred-foot mono'>
          <span>{education.place}</span>
          <span>{education.detail}</span>
        </div>
      </FadeUp>

      {certifications.map((c, i) => {
        const Tag = c.link ? motion.a : motion.div
        return (
          <FadeUp key={c.title} delay={0.1 + i * 0.1}>
            <Tag
              className='cred-card'
              {...(c.link ? { href: c.link, target: '_blank', rel: 'noreferrer' } : {})}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <span className='mono cred-kind'>Certificate</span>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
              {c.link && (
                <span className='cred-link mono'>
                  View <FiArrowUpRight />
                </span>
              )}
            </Tag>
          </FadeUp>
        )
      })}
    </div>
  </section>
)

export default Credentials
