import { useState } from 'react'
import './Header.css'

const links = [['Loans', '#products'], ['Credit Cards', '#products'], ['Investments', '#products'], ['Credit Score', '#credit-health'], ['Calculators', '#calculators'], ['Resources', '#how-it-works']]
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <div className="container header-inner">
      <a className="brand" href="#top" aria-label="Paisabazaar home">paisabazaar<span className="brand-reg">®</span>
        <span className="brand-swoosh" />
      </a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}{label !== 'Credit Score' && <span className="chevron">⌄</span>}</a>)}</nav>
      <div className="header-actions">
        <a className="search-link" href="#products" aria-label="Explore products">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </a>
        <a className="login" href="#app">Log In</a>
        <a className="signup" href="#app">Sign Up</a>
      </div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? '✕' : '☰'}</button>
    </div>
  </header>
  }
