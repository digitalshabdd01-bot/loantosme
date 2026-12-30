import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Bell, Bookmark, Camera, ChevronDown, CircleHelp,
  ClipboardList, CreditCard, House, LayoutDashboard, LogOut, Mail,
  Menu, Phone, Settings, ShieldCheck, UserRound, Wallet, X, TrendingUp,
} from 'lucide-react'
import Logo from '../../Componenet/Logo/Logo'
import { useAuth } from '../../context/useAuth'
import { getCurrentCustomer, logoutCustomer, updateCustomerProfilePicture } from '../../services/authApi'
import { prepareProfilePicture } from './profilePicture'
import personalImage from '../Home/assets/personal.webp'
import businessImage from '../Home/assets/business.webp'
import homeImage from '../Home/assets/home.webp'
import otherImage from '../Home/assets/other.webp'
import welcomeImage from '../business/assets/hero-shop-owner.png'
import cardsImage from '../../assets/images/home/credit-card-hero.png'
import investmentsImage from '../../assets/images/home/investments-hero.png'
import './Dashboard.css'

const navigation = [
  { label: 'Dashboard', hash: '', icon: LayoutDashboard },
  { label: 'My Applications', hash: '#applications', icon: ClipboardList },
  { label: 'Explore Loans', hash: '#loans', icon: Wallet },
  { label: 'Saved Loans', hash: '#saved-loans', icon: Bookmark },
  { label: 'My Profile', hash: '#profile', icon: UserRound },
  { label: 'Account Settings', hash: '#settings', icon: Settings },
]

const summaries = [
  { title: 'Total Applications', icon: ClipboardList, tone: 'green' },
  { title: 'Active Loans', icon: Wallet, tone: 'blue' },
  { title: 'Saved Loans', icon: Bookmark, tone: 'amber', id: 'saved-loans' },
  { title: 'Loan Offers', icon: CreditCard, tone: 'purple' },
]

const categories = [
  { title: 'Personal Loan', description: 'Explore options for everyday expenses and personal goals.', image: personalImage, route: '/personal-loan', tone: 'green' },
  { title: 'Business Loan', description: 'Discover funding options for your business needs.', image: businessImage, route: '/business-loan', tone: 'amber' },
  { title: 'Home Loan', description: 'Take the next step towards your own home.', image: homeImage, route: '/home-loan', tone: 'blue' },
  { title: 'Other Loans', description: 'Find options for education, vehicles and more.', image: otherImage, route: '/other-loans', tone: 'purple' },
  { title: 'Credit Cards', description: 'Compare card features when this service becomes available.', image: cardsImage, icon: CreditCard, tone: 'blue' },
  { title: 'Investments', description: 'Investment tools and services are not available yet.', image: investmentsImage, icon: TrendingUp, tone: 'green' },
]

export default function Dashboard() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [sessionError, setSessionError] = useState('')
  const [pictureBusy, setPictureBusy] = useState(false)
  const [pictureError, setPictureError] = useState('')
  const [pictureMessage, setPictureMessage] = useState('')
  const fileInput = useRef(null)
  const pictureInProgress = useRef(false)
  const logoutInProgress = useRef(false)
  const sessionGeneration = useRef(0)

  useEffect(() => {
    let active = true
    let checking = false
    const verifySession = async () => {
      if (!active || checking || logoutInProgress.current || pictureInProgress.current) return
      checking = true
      const generation = sessionGeneration.current
      try {
        const response = await getCurrentCustomer()
        if (!active || logoutInProgress.current || pictureInProgress.current || generation !== sessionGeneration.current) return
        setUser(response.user || null)
        setSessionError('')
      } catch (error) {
        if (!active || logoutInProgress.current || pictureInProgress.current || generation !== sessionGeneration.current) return
        if (error.status === 401) setUser(null)
        else setSessionError('Unable to recheck your session. Please check your connection.')
      } finally {
        checking = false
      }
    }
    verifySession()
    const interval = window.setInterval(verifySession, 60000)
    window.addEventListener('focus', verifySession)
    return () => {
      active = false
      window.clearInterval(interval)
      window.removeEventListener('focus', verifySession)
    }
  }, [setUser])

  const handleLogout = async () => {
    if (logoutInProgress.current || pictureInProgress.current) return
    logoutInProgress.current = true
    sessionGeneration.current += 1
    setLoggingOut(true)
    setLogoutError('')
    try {
      await logoutCustomer()
    } catch (error) {
      if (error.status !== 401) {
        setLogoutError('Could not sign out. Please retry before leaving this device.')
        logoutInProgress.current = false
        setLoggingOut(false)
        return
      }
    }
    setUser(null)
    navigate('/login', { replace: true })
  }

  const savePicture = async (file) => {
    if (pictureInProgress.current || logoutInProgress.current) return
    pictureInProgress.current = true
    sessionGeneration.current += 1
    setPictureBusy(true)
    setPictureError('')
    setPictureMessage('')
    try {
      const picture = file === null ? null : await prepareProfilePicture(file)
      const response = await updateCustomerProfilePicture(picture)
      if (!response.user) throw new Error('Photo could not be saved. Please try again.')
      setUser(response.user)
      setPictureMessage(file === null ? 'Profile photo removed.' : 'Profile photo updated.')
    } catch (error) {
      if (error.status === 401) setUser(null)
      else setPictureError(error.message || 'Could not update photo. Please try again.')
    } finally {
      pictureInProgress.current = false
      setPictureBusy(false)
    }
  }

  const onPictureChange = event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) savePicture(file)
  }

  const name = user?.fullName || 'Customer'
  const firstName = name.trim().split(/\s+/)[0] || 'Customer'
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('') || 'C'

  return (
    <div className="customer-dashboard">
      <aside id="customer-dashboard-sidebar" className={'cd-sidebar' + (menuOpen ? ' cd-sidebar-open' : '')}>
        <Link to="/" className="cd-brand" aria-label="Loan to SME home"><Logo /></Link>
        <p className="cd-menu-caption">WORKSPACE</p>
        <nav className="cd-nav" aria-label="Customer dashboard">
          {navigation.map(({ label, hash: target, icon: Icon }) => (
            <Link key={label} to={'/dashboard' + target} className={hash === target ? 'cd-nav-active' : ''} aria-current={hash === target ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              <Icon size={19} aria-hidden="true" /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="cd-sidebar-bottom">
          <div className="cd-sidebar-note"><ShieldCheck size={21} /><span>Your account is protected</span></div>
          <Link to="/" className="cd-sidebar-home"><House size={19} /> Visit website</Link>
          <button type="button" className="cd-sidebar-logout" onClick={handleLogout} disabled={loggingOut || pictureBusy}><LogOut size={19} /> {loggingOut ? 'Signing out…' : 'Log out'}</button>
        </div>
      </aside>
      <div className="cd-workspace">
        <header className="cd-topbar">
          <div className="cd-topbar-start">
            <button className="cd-menu-toggle" type="button" onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-controls="customer-dashboard-sidebar" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
            <span className="cd-topbar-title">Customer Dashboard</span>
          </div>
          <div className="cd-topbar-actions">
            <span className="cd-notification" title="Notifications — coming soon" aria-label="Notifications coming soon"><Bell size={21} aria-hidden="true" /></span>
            <Link className="cd-profile-link" to="/dashboard#profile">
              <span className="cd-avatar">{user?.profilePicture ? <img src={user.profilePicture} alt="" /> : initials}</span>
              <span className="cd-profile-label"><strong>{name}</strong><small>Customer account</small></span>
              <ChevronDown size={16} aria-hidden="true" />
            </Link>
          </div>
        </header>
        <main className="cd-main" id="dashboard-main">
          {logoutError && <p className="cd-alert" role="alert">{logoutError}</p>}
          {sessionError && <p className="cd-alert" role="status">{sessionError}</p>}
          <section className="cd-welcome">
            <div className="cd-welcome-content">
              <span className="cd-welcome-kicker"><span /> YOUR FINANCIAL JOURNEY</span>
              <h1>Welcome back, {firstName}!</h1>
              <p>Explore loan options and manage your account, all in one place.</p>
              <Link to="/dashboard#loans" className="cd-primary">Explore loans <ArrowRight size={18} /></Link>
            </div>
            <div className="cd-welcome-image"><img src={welcomeImage} alt="" /></div>
          </section>
          <section id="applications" className="cd-section">
            <div className="cd-section-heading"><div><h2>Overview</h2><p>Your loan activity at a glance</p></div><span className="cd-subtle-label">Coming soon</span></div>
            <div className="cd-summary-grid">
              {summaries.map(({ title, icon: Icon, tone, id }) => (
                <article key={title} id={id} className="cd-summary-card"><span className={'cd-summary-icon cd-tone-' + tone}><Icon size={22} /></span><h3>{title}</h3><strong>—</strong><p>Not available yet</p></article>
              ))}
            </div>
          </section>
          <section id="loans" className="cd-section">
            <div className="cd-section-heading"><div><h2>Explore Loan Categories</h2><p>Find financial options that fit your needs.</p></div><Link to="/#products" className="cd-text-link">View all <ArrowRight size={16} /></Link></div>
            <div className="cd-category-grid">
              {categories.map(({ title, description, route, image, tone }) => (
                <article className={'cd-category-card cd-category-' + tone} key={title}>
                  <div className="cd-category-image"><img src={image} alt="" loading="lazy" /></div>
                  <div className="cd-category-body"><h3>{title}</h3><p>{description}</p>{route ? <Link to={route} className="cd-category-link">Explore now <ArrowRight size={16} /></Link> : <span className="cd-coming">Coming soon</span>}</div>
                </article>
              ))}
            </div>
          </section>
          <section id="profile" className="cd-section">
            <div className="cd-section-heading"><div><h2>My Profile</h2><p>Your registered account information</p></div></div>
            <div className="cd-profile-card">
              <div className="cd-profile-intro">
                <span className="cd-avatar cd-avatar-large">{user?.profilePicture ? <img src={user.profilePicture} alt="" /> : initials}</span>
                <div className="cd-profile-info"><h3>{name}</h3><p>Customer account</p></div>
                <div className="cd-photo-actions">
                  <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" onChange={onPictureChange} hidden />
                  <button type="button" className="cd-photo-button" onClick={() => fileInput.current?.click()} disabled={pictureBusy || loggingOut}><Camera size={17} />{pictureBusy ? 'Saving…' : 'Change photo'}</button>
                  {user?.profilePicture && <button type="button" className="cd-photo-remove" disabled={pictureBusy || loggingOut} onClick={() => savePicture(null)}>Remove photo</button>}
                </div>
              </div>
              <p className="cd-photo-help">JPG, PNG or WebP · Up to 5 MB · Cropped to a square</p>
              {pictureError && <p className="cd-photo-error" role="alert">{pictureError}</p>}
              {pictureMessage && <p className="cd-photo-success" role="status">{pictureMessage}</p>}
              <dl className="cd-profile-fields">
                <div><UserRound size={20} /><div><dt>Full name</dt><dd>{name}</dd></div></div>
                <div><Mail size={20} /><div><dt>Email address</dt><dd>{user?.email || 'Not available'}</dd></div></div>
                <div><Phone size={20} /><div><dt>Mobile number</dt><dd>{user?.mobileNumber || 'Not available'}</dd></div></div>
              </dl>
            </div>
          </section>
          <section id="settings" className="cd-section">
            <div className="cd-section-heading"><div><h2>Account Settings</h2><p>Manage access to your account.</p></div></div>
            <div className="cd-settings-card"><div><h3>Session and security</h3><p>Sign out securely when you finish using your account.</p></div><button className="cd-logout-button" type="button" onClick={handleLogout} disabled={loggingOut || pictureBusy}><LogOut size={18} />{loggingOut ? 'Signing out…' : 'Log out'}</button></div>
            <p className="cd-settings-note"><CircleHelp size={16} /> Password recovery is not yet available in the dashboard.</p>
          </section>
          <footer className="cd-footer">Loan to SME · Customer workspace</footer>
        </main>
      </div>
    </div>
  )
}
