import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi'
import { profile } from '../data'
import { FadeUp, MaskLine } from './ui'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['WhatsApp', profile.whatsapp],
    ['Call', profile.phoneHref],
  ].filter(([, href]) => href)

  return (
    <section className='section contact' id='contact'>
      <div className='section-label mono'>
        <span>06</span>
        <span className='section-bar section-bar--static' />
        <span>Contact</span>
      </div>

      <h2 className='contact-title'>
        <MaskLine>Have something</MaskLine>
        <MaskLine delay={0.08}>
          <em>worth building?</em>
        </MaskLine>
      </h2>

      <FadeUp className='contact-row' delay={0.2}>
          <a className='btn btn--solid contact-cta' href={`mailto:${profile.email}?subject=Hello%20Vamshi`}>
            <span>Email me</span>
            <FiArrowUpRight />
          </a>

        <div className='contact-side'>
          <button className='email-copy' onClick={copy}>
            <span>{profile.email}</span>
            <AnimatePresence mode='wait' initial={false}>
              <motion.span
                key={copied ? 'done' : 'copy'}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? <FiCheck /> : <FiCopy />}
              </motion.span>
            </AnimatePresence>
          </button>
          <p className='mono contact-hint'>{copied ? 'Copied to clipboard' : 'Click to copy'}</p>

          <ul className='contact-links'>
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel='noreferrer'>
                  <span className='nav-roll' data-text={label}>
                    {label}
                  </span>
                  <FiArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeUp>
    </section>
  )
}

export default Contact
