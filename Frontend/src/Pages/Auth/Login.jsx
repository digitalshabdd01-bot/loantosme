import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginCustomer } from '../../services/authApi'
import { useAuth } from '../../context/useAuth'
import { COMPANY_NAME } from '../../config/company.js'
import './Auth.css'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setUser, loading } = useAuth()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    const value = identifier.trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    const validMobile = /^[6-9]\d{9}$/.test(value)
    if (!validEmail && !validMobile) nextErrors.identifier = 'Enter a valid email or 10-digit Indian mobile number.'
    if (!password) nextErrors.password = 'Password is required.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async event => {
    event.preventDefault()
    setServerError('')
    if (loading || submitting || !validate()) return

    setSubmitting(true)
    try {
      const response = await loginCustomer({ identifier: identifier.trim(), password })
      setUser(response.user || null)
      navigate(location.state?.from === '/dashboard' ? location.state.from : '/dashboard', { replace: true })
    } catch (error) {
      setServerError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return <main className="auth-page">
    <div className="auth-shell">
      <aside className="auth-visual">
        <div className="auth-visual-content">
          <p className="auth-visual-kicker">Welcome back</p>
          <h1>Your financial journey, all in one place.</h1>
          <p className="auth-visual-copy">Sign in to continue exploring thoughtful loan options with {COMPANY_NAME}.</p>
          <ul className="auth-benefits">
            <li><span className="auth-benefit-icon"><LockKeyhole size={16} /></span>Protected with secure access</li>
            <li><span className="auth-benefit-icon"><ArrowRight size={16} /></span>Pick up where you left off</li>
          </ul>
        </div>
      </aside>
      <section className="auth-form-panel">
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-header">
            <h2>Welcome back</h2>
            <p>Log in securely using your registered email or mobile number.</p>
          </div>
          {serverError && <div className="auth-alert error" role="alert">{serverError}</div>}

          <div className="auth-field">
            <label className="auth-label" htmlFor="login-identifier">Email or mobile number</label>
            <div className="auth-input-wrap">
              <Mail className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="login-identifier" className={`auth-input${errors.identifier ? ' has-error' : ''}`} value={identifier} onChange={event => { setIdentifier(event.target.value); setErrors(current => ({ ...current, identifier: '' })); setServerError('') }} placeholder="you@example.com or 10-digit mobile" autoComplete="username" />
            </div>
            <FieldError>{errors.identifier}</FieldError>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="login-password" type={showPassword ? 'text' : 'password'} className={`auth-input has-toggle${errors.password ? ' has-error' : ''}`} value={password} onChange={event => { setPassword(event.target.value); setErrors(current => ({ ...current, password: '' })); setServerError('') }} placeholder="Enter your password" autoComplete="current-password" />
              <button type="button" className="auth-password-toggle" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            <FieldError>{errors.password}</FieldError>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '-2px 0 22px' }}><Link className="auth-inline-link" to="/forgot-password">Forgot password?</Link></div>
          <button className="auth-submit" type="submit" disabled={submitting || loading}>{loading ? 'Checking session…' : submitting ? 'Logging in…' : <>Log in <ArrowRight size={18} aria-hidden="true" /></>}</button>
          <p className="auth-form-footer">New to {COMPANY_NAME}? <Link className="auth-inline-link" to="/signup">Create an account</Link></p>
        </form>
      </section>
    </div>
  </main>
}

function FieldError({ children }) {
  return children ? <span className="auth-field-error" role="alert">{children}</span> : null
}
