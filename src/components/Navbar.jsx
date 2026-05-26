import React from 'react'
import { Link } from 'react-scroll'
import { FaMoon, FaSun } from 'react-icons/fa'

const Navbar = ({ theme, setTheme }) => {

  return (

    <nav className='navbar'>

      <h2 className='logo'>&lt;VS/&gt;</h2>

      <ul>

        <li>
          <Link to='about' smooth={true}>About</Link>
        </li>

        <li>
          <Link to='skills' smooth={true}>Skills</Link>
        </li>

        <li>
          <Link to='experience' smooth={true}>Experience</Link>
        </li>

        <li>
          <Link to='projects' smooth={true}>Projects</Link>
        </li>

        <li>
          <Link to='contact' smooth={true}>Contact</Link>
        </li>

      </ul>

      <button
        onClick={() =>
          setTheme(theme === 'dark' ? 'light' : 'dark')
        }
      >
        {
          theme === 'dark'
            ? <FaSun />
            : <FaMoon />
        }
      </button>

    </nav>
  )
}

export default Navbar