import React from 'react'
import { FaEnvelope } from 'react-icons/fa'

const Contact = () => {

  return (

    <section
      id='contact'
      className='section'
    >

      <h2>Contact Me</h2>

      <div className='contact-container'>

        <h3>
          Interested in working together?
        </h3>

        <p>
          Feel free to reach out through email.
        </p>

        <a
          href='mailto:suthralavamshikrishna@gmail.com?subject=Portfolio Contact'
          className='mail-btn'
        >

          <FaEnvelope />

          Mail Me At
          suthralavamshikrishna@gmail.com

        </a>

      </div>

    </section>
  )
}

export default Contact