import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { profile } from '../data'

const hyderabadTime = () =>
  new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true })

const Footer = () => {
  const [time, setTime] = useState(hyderabadTime)

  useEffect(() => {
    const id = setInterval(() => setTime(hyderabadTime()), 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className='footer'>
      <div className='footer-big' aria-hidden='true'>
        {profile.lastName}
      </div>
      <div className='footer-row mono'>
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span>Hyderabad · {time} IST</span>
        <a href='#top' className='to-top'>
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  )
}

export default Footer
