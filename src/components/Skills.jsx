import React from 'react'

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJava,
  FaDatabase
} from 'react-icons/fa'

import { VscVscode } from 'react-icons/vsc'

import {
  SiJavascript,
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiPostgresql,
  SiEclipseide
} from 'react-icons/si'

const Skills = () => {

  const skills = [

    {
      icon: <FaHtml5 />,
      name: 'HTML5'
    },

    {
      icon: <FaCss3Alt />,
      name: 'CSS3'
    },

    {
      icon: <SiJavascript />,
      name: 'JavaScript'
    },

    {
      icon: <FaReact />,
      name: 'React JS'
    },

    {
      icon: <FaJava />,
      name: 'Java'
    },

    {
      icon: <SiSpringboot />,
      name: 'Spring Boot'
    },

    {
      icon: <SiHibernate />,
      name: 'Hibernate'
    },

    {
      icon: <FaDatabase />,
      name: 'JDBC'
    },

    {
      icon: <SiMysql />,
      name: 'MySQL'
    },

    {
      icon: <SiPostgresql />,
      name: 'PostgreSQL'
    },

    {
      icon: <FaDatabase />,
      name: 'Oracle SQL'
    },

    {
      icon: <VscVscode />,
      name: 'VS Code'
    },

    {
      icon: <SiEclipseide />,
      name: 'Eclipse'
    }

  ]

  return (

    <section
      id='skills'
      className='section'
    >

      <h2>Skills</h2>

      <div className='skills-grid'>

        {
          skills.map((skill, index) => (

            <div
              className='skill-card'
              key={index}
            >

              <div className='skill-icon'>
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

            </div>

          ))
        }

      </div>

    </section>
  )
}

export default Skills