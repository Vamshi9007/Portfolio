import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiPlus } from 'react-icons/fi'
import { projects } from '../data'
import { SectionHead } from './ui'
import { ChatVisual, ReviewVisual, TowersVisual } from './ProjectVisuals'

const visuals = { phoenix: ChatVisual, tdr: TowersVisual, reporter: ReviewVisual }

// Cards pin on top of each other; earlier cards shrink back as later ones arrive.
const Card = ({ project, index, total, progress }) => {
  const Visual = visuals[project.id]
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index - 1) * 0.05])
  const [open, setOpen] = useState(false)

  return (
    <div className='project-pin' style={{ '--i': index }}>
      <motion.article className='project' style={{ scale }}>
        <div className='project-text'>
          <div className='project-top mono'>
            <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
            <span>{project.kicker}</span>
          </div>
          <h3>{project.name}</h3>
          <p className='project-summary'>{project.summary}</p>
          {/* The toggle only shows on phones; on larger screens the details are always open. */}
          <button className='project-more mono' onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? 'Hide details' : 'How it works'}
            <FiPlus className={open ? 'is-open' : ''} />
          </button>
          <div className={`project-points-wrap ${open ? 'is-open' : ''}`}>
            <dl className='project-points'>
              {project.points.map(([term, text]) => (
                <div key={term}>
                  <dt className='mono'>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className='stack'>
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className='project-visual'>
          <Visual />
        </div>
      </motion.article>
    </div>
  )
}

const Projects = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className='section work' id='work'>
      <SectionHead index='04' label='Selected work' title='Things I’ve' accent='built.' />
      <div className='project-stack' ref={ref}>
        {projects.map((p, i) => (
          <Card key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

export default Projects
