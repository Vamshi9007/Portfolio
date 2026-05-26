import React from 'react'

import bbk from '../assets/bbk.jpg'
import ai from '../assets/ai.jpg'
import hospital from '../assets/hospital.jpg'

const Projects = () => {

  const projects = [

    {
      image: bbk,
      title: 'BBK Bites',
      description:
        'A food ordering and recipe information platform built using HTML, CSS, and JavaScript with interactive UI and dynamic cart features.',
      tech: 'HTML · CSS · JavaScript',
      github: 'https://github.com/Vamshi9007/BBK-Bites'
    },

    {
      image: ai,
      title: 'AI-Agent-Framework',
      description:
        'An intelligent autonomous agent framework designed to execute tasks, adapt dynamically, and automate workflows efficiently.',
      tech: 'TypeScript',
      github: 'https://github.com/Vamshi9007/AI-Agent-Framework-'
    },

    {
      image: hospital,
      title: 'Hospital Management System',
      description:
        'Java Full Stack application developed using JDBC, Servlets, Hibernate, and JPA for managing hospital records efficiently.',
      tech: 'Java Full Stack',
      github: '#'
    }

  ]

  return (

    <section
      id='projects'
      className='section'
    >

      <h2>Projects</h2>

      <div className='projects-grid'>

        {
          projects.map((project, index) => (

            <div
              className='project-card'
              key={index}
            >

              <img
                src={project.image}
                alt=''
              />

              <div className='project-content'>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <h4>{project.tech}</h4>

                <a
                  href={project.github}
                  target='_blank'
                >

                  <button>
                    View Project
                  </button>

                </a>

              </div>

            </div>

          ))
        }

      </div>

    </section>
  )
}

export default Projects