import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from '../Logo/Logo'
import HomeLoanMenu from './HomeLoanMenu'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [homeLoanOpen, setHomeLoanOpen] = useState(false)
  const homeLoanButton = useRef(null)
  const openedByHover = useRef(false)
  const location = useLocation()
  const closeNavigation = () => {
    setHomeLoanOpen(false)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <nav id="header-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/personal-loan" onClick={() => setMenuOpen(false)}>Personal Loan</NavLink>
          <NavLink to="/business-loan" onClick={() => setMenuOpen(false)}>Business Loan</NavLink>
          <div
            className="home-loan-nav"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
                openedByHover.current = !homeLoanOpen
                setHomeLoanOpen(true)
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
                openedByHover.current = false
                setHomeLoanOpen(false)
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setHomeLoanOpen(false)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation()
                setHomeLoanOpen(false)
                homeLoanButton.current?.focus()
              }
            }}
          >
            <button
              ref={homeLoanButton}
              type="button"
              className={'home-loan-nav-button' + (location.pathname.replace(/\/$/, '') === '/home-loan' ? ' active' : '')}
              aria-expanded={homeLoanOpen}
              aria-controls="home-loan-navigation"
              onClick={(event) => {
                if (event.detail && openedByHover.current) {
                  openedByHover.current = false
                  setHomeLoanOpen(true)
                } else {
                  setHomeLoanOpen(!homeLoanOpen)
                }
              }}
            >
              Home Loan <ChevronDown size={15} aria-hidden="true" />
            </button>
            {homeLoanOpen && (
              <div id="home-loan-navigation" className="home-loan-dropdown">
                <HomeLoanMenu onNavigate={closeNavigation} />
              </div>
            )}
          </div>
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
          onClick={() => { setMenuOpen(!menuOpen); setHomeLoanOpen(false) }}
        >
          {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
