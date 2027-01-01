import { useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/deployments', label: 'Deployments' },
  { to: '/ai-assistant', label: 'AI Assistant' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="DeployMate home">
          <img alt="DeployMate" className="brand-logo" src="/deploymate-logo.png" />
        </NavLink>
        <button
          ref={menuButtonRef}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(({ to, label, end }) => (
            <NavLink
              end={end}
              key={to}
              onClick={() => setMenuOpen(false)}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          <NavLink className="login-link" onClick={() => setMenuOpen(false)} to="/login">
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
