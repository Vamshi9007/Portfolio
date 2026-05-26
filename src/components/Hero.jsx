import React from 'react'
import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'
import { FaDownload } from 'react-icons/fa'

import profile from '../assets/profile.png'
import resume from '../assets/Vamshi_Resume.pdf'

const Hero = () => {

  return (

    <section className='hero'>

      <div className='hero-left'>

        <motion.h1
          initial={{ opacity:0, x:-100 }}
          animate={{ opacity:1, x:0 }}
          transition={{ duration:1 }}
        >
          Hi, I'm <span>Vamshi Krishna Suthrala</span>
        </motion.h1>

        <TypeAnimation
          sequence={[
            'Java Full Stack Developer',
            2000,
            'React Developer',
            2000,
            'Spring Boot Developer',
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />

        <p>
          Building scalable full-stack applications with Java,
          Spring Boot, and modern frontend technologies.
        </p>

        <div className='hero-buttons'>

          <a href={resume} download>

            <button>
              <FaDownload />
              Download Resume
            </button>

          </a>

        </div>

      </div>

      <div className='hero-right'>

        <img
          src={profile}
          alt=''
          className='profile-full'
        />

      </div>

    </section>
  )
}

export default Hero