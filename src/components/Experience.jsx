import React from 'react'

import divis from '../assets/divis.png'
import apkapay from '../assets/apkapay.jpg'

const Experience = () => {

  return (

    <section
      id='experience'
      className='section'
    >

      <h2>Experience</h2>

      <div className='experience-card'>

        <div className='experience-top'>

          <img
            src={divis}
            alt=''
          />

          <div>

            <h3>Supervisor</h3>

            <h4>DIVIS LABORATORIES · Full-time</h4>

            <p>
              Sep 2023 - Aug 2025 · 2 yrs
            </p>

            <span>
              Visakhapatnam, Andhra Pradesh, India · Remote
            </span>

          </div>

        </div>

        <ul>

          <li>
            Contractor Supervision and Leadership Development
          </li>

          <li>
            Maintained operational workflows and team coordination
          </li>

          <li>
            Assisted in process monitoring and productivity enhancement
          </li>

        </ul>

      </div>

      <div className='experience-card'>

        <div className='experience-top'>

          <img
            src={apkapay}
            alt=''
          />

          <div>

            <h3>Android Developer Intern</h3>

            <h4>Apkapay · Internship</h4>

            <p>
              Apr 2023 - Sep 2023 · 6 mos
            </p>

            <span>
              Hyderabad, Telangana, India · On-site
            </span>

          </div>

        </div>

        <ul>

          <li>
            Worked on Android application development using Java and XML
          </li>

          <li>
            Developed UI components and integrated backend APIs
          </li>

          <li>
            Collaborated with development teams for application testing
          </li>

        </ul>

      </div>

    </section>
  )
}

export default Experience