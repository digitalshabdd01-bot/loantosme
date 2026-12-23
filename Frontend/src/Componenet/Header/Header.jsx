import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../Logo/Logo'
import './Header.css'

function Chevron() {
  return (
    <svg className="chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <nav id="header-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/personal-loan" onClick={() => setMenuOpen(false)}>Personal Loan</NavLink>
          <NavLink to="/business-loan" onClick={() => setMenuOpen(false)}>Business Loan</NavLink>
          <Link to="/#how-it-works" onClick={() => setMenuOpen(false)}>Home Loan </Link>
          <Link to="/#partners" onClick={() => setMenuOpen(false)}>Other Loan</Link>
        </nav>

        <div className="header-actions">
          <Link className="search-link" to="/#products" aria-label="Explore products">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </Link>
          <Link className="login" to="/#app">Log In</Link>
          <Link className="signup" to="/#app">Sign Up</Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-controls="header-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
