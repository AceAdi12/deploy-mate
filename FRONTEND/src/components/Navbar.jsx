import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/deployments', label: 'Deployments' },
  { to: '/ai-assistant', label: 'AI Assistant' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="DeployMate home">
          <img alt="DeployMate" className="brand-logo" src="/deploymate-logo.png" />
        </NavLink>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Main navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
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
