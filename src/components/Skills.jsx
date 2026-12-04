import { motion } from 'framer-motion'
import { skillGroups } from '../data'
import { SectionHead } from './ui'
import { ease } from '../motion'

const Skills = () => (
  <section className='section skills' id='skills'>
    <SectionHead index='02' label='Toolkit' title='What I' accent='work with.' />

    <div className='skill-rows'>
      {skillGroups.map((group, gi) => (
        <motion.div
          className='skill-row'
          key={group.title}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, margin: '-8% 0px' }}
        >
          <motion.span
            className='skill-row-line'
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
            transition={{ duration: 1.1, ease }}
          />
          <div className='skill-row-head'>
            <span className='mono'>0{gi + 1}</span>
            <h3>{group.title}</h3>
          </div>
          <ul className='chips'>
            {group.items.map((item, i) => (
              <motion.li
                key={item}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.04 }}
                whileHover={{ y: -3 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </section>
)

export default Skills
