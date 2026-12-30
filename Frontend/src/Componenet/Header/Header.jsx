import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, UserRound } from 'lucide-react'
import Logo from '../Logo/Logo'
import { useAuth } from '../../context/useAuth'
import './Header.css'


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { isAuthenticated } = useAuth()
  const appStyleHeader = ['/', '/personal-loan', '/business-loan', '/home-loan', '/other-loans', '/other-loan'].includes(pathname)

  return (
    <header className={'site-header' + (appStyleHeader ? ' mobile-home-header' : '')}>
      <div className="container header-inner">
       <Link className="header-brand" to="/"><Logo /></Link> 

        <nav id="header-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/personal-loan" onClick={() => setMenuOpen(false)}>Personal Loan</NavLink>
          <NavLink to="/business-loan" onClick={() => setMenuOpen(false)}>Business Loan</NavLink>
          <NavLink to="/home-loan" onClick={() => setMenuOpen(false)}>Home Loan</NavLink>
          <NavLink to="/other-loans" onClick={() => setMenuOpen(false)}>Other Loans</NavLink>
          {appStyleHeader && <div className="mobile-menu-account">{isAuthenticated ? <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link> : <><Link to="/login" onClick={() => setMenuOpen(false)}>Log In</Link><Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link></>}</div>}
        </nav>

        <div className="header-actions">
          {!isAuthenticated && <Link className="login" to="/login">Log In</Link>}
          <Link className="mobile-account-link" to={isAuthenticated ? '/dashboard' : '/login'} aria-label="Customer account"><UserRound size={23} aria-hidden="true" /></Link>
          <Link className="signup" to={isAuthenticated ? '/dashboard' : '/signup'}>{isAuthenticated ? 'Dashboard' : 'Sign Up'}</Link>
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
