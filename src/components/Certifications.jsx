import React from 'react'
import { motion } from 'framer-motion'

const Certifications = () => {

  const certificates = [
    {
      title: 'Android Application Development',
      provider: 'Great Learning',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
      link: 'https://www.mygreatlearning.com/certificate/FIZUQXFF'
    },
    {
      title: 'Online Computer Programming',
      provider: 'Guvi',
      image:
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
      link: '#'
    }
  ]

  return (
    <section className='section' id='certifications'>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Certifications
      </motion.h2>

      <div className='certifications-grid'>

        {
          certificates.map((cert, index) => (

            <motion.div
              className='certificate-card'
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
            >

              <img src={cert.image} alt={cert.title} />

              <div className='certificate-content'>
                <h3>{cert.title}</h3>
                <p>{cert.provider}</p>

                <a href={cert.link} target='_blank'>
                  <button>View Certificate</button>
                </a>
              </div>

            </motion.div>

          ))
        }

      </div>

    </section>
  )
}

export default Certifications