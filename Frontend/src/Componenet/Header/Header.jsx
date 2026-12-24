import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../Logo/Logo'
import './Header.css'


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
       <Link to="/"><Logo /></Link> 

        <nav id="header-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/personal-loan" onClick={() => setMenuOpen(false)}>Personal Loan</NavLink>
          <NavLink to="/business-loan" onClick={() => setMenuOpen(false)}>Business Loan</NavLink>
          <NavLink to="/home-loan" onClick={() => setMenuOpen(false)}>Home Loan</NavLink>
          <NavLink to="/other-loans" onClick={() => setMenuOpen(false)}>Other Loans</NavLink>
        </nav>

        <div className="header-actions">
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
