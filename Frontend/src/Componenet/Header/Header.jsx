import { useState } from 'react'
import './Header.css'
import Logo from '../Logo/Logo'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  function toggleMenu() {
    setMenuOpen(!menuOpen)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        {/* Main navigation */}
        <nav
          className={menuOpen ? 'nav-links open' : 'nav-links'}
          aria-label="Main navigation"
        >
          {[
            ['Loans', '#products'],
            ['Calculators', '#calculators'],
            ['Resources', '#how-it-works'],
            ['Company', '#partners'],
          ].map(([label, href]) => (
            <a href={href} onClick={closeMenu} key={label}>
              {label}
              <svg className="chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
        </nav>

        {/* Search and account links */}
        <div className="header-actions">
          <a className="search-link" href="#products" aria-label="Explore products">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </a>

          <a className="login" href="#app">Log In</a>
          <a className="signup" href="#app">Sign Up</a>
        </div>

        {/* Mobile menu button */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
