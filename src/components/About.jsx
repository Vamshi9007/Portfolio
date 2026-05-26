import React from 'react'

const About = () => {

  const aboutData = [

    '500+ Coding Problems Solved',

    'Strong knowledge in Java Full Stack Development',

    'Hands-on experience with React & Spring Boot',

    'Good understanding of OOP Concepts',

    'Backend development using JDBC & Hibernate',

    'Responsive Frontend UI Development',

    'Database Management with MySQL & PostgreSQL',

    'Passionate about building scalable applications'

  ]

  return (

    <section
      id='about'
      className='section'
    >

      <h2>About Me</h2>

      <div className='about-grid'>

        {
          aboutData.map((item, index) => (

            <div
              className='about-card'
              key={index}
            >

              <h3>{item}</h3>

            </div>

          ))
        }

      </div>

    </section>
  )
}

export default About