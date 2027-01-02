import { useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { registerCustomer } from '../../services/authApi'
import { COMPANY_NAME } from '../../config/company.js'
import TermsDialog from './TermsDialog'
import './Auth.css'

const initialForm = {
  fullName: '',
  email: '',
  mobileNumber: '',
  password: '',
  confirmPassword: '',
  termsAccepted: false,
}

function getPasswordError(password) {
  if (!password) return 'Password is required.'
  if (password.length < 12) return 'Use at least 12 characters.'
  if (new TextEncoder().encode(password).length > 72) return 'Password is too long.'
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9\s]/.test(password)) {
    return 'Add uppercase, lowercase, number and special character.'
  }
  return ''
}

function getStrength(password) {
  if (!password) return { score: 0, label: '' }
  let score = 0
  if (password.length >= 12) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9\s]/.test(password)) score += 1
  if (score <= 1) return { score, label: 'Weak', tone: 'weak' }
  if (score <= 3) return { score, label: 'Fair', tone: 'fair' }
  return { score, label: 'Strong', tone: 'strong' }
}

function FieldError({ children }) {
  return children ? <span className="auth-field-error" role="alert">{children}</span> : null
}

function AuthVisual() {
  return <aside className="auth-visual">
    <div className="auth-visual-content">
      <p className="auth-visual-kicker">Smarter finance, stronger future</p>
      <h1>Build your next financial milestone.</h1>
      <p className="auth-visual-copy">Create your secure {COMPANY_NAME} account and keep your financial choices in one trusted place.</p>
      <ul className="auth-benefits">
        <li><span className="auth-benefit-icon"><Check size={16} /></span>Secure account access</li>
        <li><span className="auth-benefit-icon"><Check size={16} /></span>Simple loan discovery</li>
        <li><span className="auth-benefit-icon"><Check size={16} /></span>Built for Indian customers</li>
      </ul>
    </div>
  </aside>
}

export default function Signup() {
  const navigate = useNavigate()
  const termsDialog = useRef(null)
  const termsTrigger = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const strength = useMemo(() => getStrength(form.password), [form.password])

  const updateField = (field, value) => {
    setForm(current => ({ ...current, [field]: value }))
    setErrors(current => ({ ...current, [field]: '' }))
    setServerError('')
  }

  const validate = () => {
    const nextErrors = {}
    if (form.fullName.trim().length < 2 || form.fullName.trim().length > 100) nextErrors.fullName = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(form.mobileNumber.trim())) nextErrors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.'
    const passwordError = getPasswordError(form.password)
    if (passwordError) nextErrors.password = passwordError
    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Passwords do not match.'
    if (!form.termsAccepted) nextErrors.termsAccepted = 'Please accept the Terms and Conditions.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async event => {
    event.preventDefault()
    setSuccess('')
    if (!validate()) return

    setSubmitting(true)
    try {
      await registerCustomer({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        mobileNumber: form.mobileNumber.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        termsAccepted: form.termsAccepted,
      })
      setForm(initialForm)
      setErrors({})
      setSuccess('Account created successfully. You can now log in.')
    } catch (error) {
      const fieldErrors = {}
      error.details?.forEach(detail => {
        if (detail.field) fieldErrors[detail.field] = detail.message
      })
      setErrors(fieldErrors)
      setServerError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return <main className="auth-page">
    <div className="auth-shell">
      <AuthVisual />
      <section className="auth-form-panel">
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-header">
            <h2>Create your account</h2>
            <p>Start your journey with a secure Loan to SME account.</p>
          </div>
          {serverError && <div className="auth-alert error" role="alert">{serverError}</div>}
          {success && <div className="auth-alert success" role="status">{success}</div>}

          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-full-name">Full name</label>
            <div className="auth-input-wrap">
              <UserRound className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="signup-full-name" className={`auth-input${errors.fullName ? ' has-error' : ''}`} value={form.fullName} onChange={event => updateField('fullName', event.target.value)} placeholder="Your full name" autoComplete="name" />
            </div>
            <FieldError>{errors.fullName}</FieldError>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="signup-email" type="email" className={`auth-input${errors.email ? ' has-error' : ''}`} value={form.email} onChange={event => updateField('email', event.target.value)} placeholder="you@example.com" autoComplete="email" />
            </div>
            <FieldError>{errors.email}</FieldError>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-mobile">Mobile number</label>
            <div className="auth-input-wrap">
              <Phone className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="signup-mobile" inputMode="numeric" className={`auth-input${errors.mobileNumber ? ' has-error' : ''}`} value={form.mobileNumber} onChange={event => updateField('mobileNumber', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" autoComplete="tel" />
            </div>
            <FieldError>{errors.mobileNumber}</FieldError>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="signup-password" type={showPassword ? 'text' : 'password'} className={`auth-input has-toggle${errors.password ? ' has-error' : ''}`} value={form.password} onChange={event => updateField('password', event.target.value)} placeholder="Create a strong password" autoComplete="new-password" />
              <button type="button" className="auth-password-toggle" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            {form.password && <div className="auth-strength" aria-label={`Password strength: ${strength.label}`}><div className="auth-strength-bars">{[1, 2, 3, 4].map(bar => <span key={bar} className={`auth-strength-bar${bar <= strength.score ? ` active ${strength.tone}` : ''}`} />)}</div><span className="auth-strength-label">{strength.label}</span></div>}
            <FieldError>{errors.password}</FieldError>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="signup-confirm-password">Confirm password</label>
            <div className="auth-input-wrap">
              <LockKeyhole className="auth-input-icon" size={18} aria-hidden="true" />
              <input id="signup-confirm-password" type={showConfirmPassword ? 'text' : 'password'} className={`auth-input has-toggle${errors.confirmPassword ? ' has-error' : ''}`} value={form.confirmPassword} onChange={event => updateField('confirmPassword', event.target.value)} placeholder="Re-enter your password" autoComplete="new-password" />
              <button type="button" className="auth-password-toggle" onClick={() => setShowConfirmPassword(value => !value)} aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}>{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            <FieldError>{errors.confirmPassword}</FieldError>
          </div>

          <div className={`auth-check-row${errors.termsAccepted ? ' has-error' : ''}`}>
            <input id="signup-terms" type="checkbox" checked={form.termsAccepted} onChange={event => updateField('termsAccepted', event.target.checked)} aria-describedby={errors.termsAccepted ? 'signup-terms-error' : undefined} />
            <span><label htmlFor="signup-terms">I agree to the</label>{' '}<button ref={termsTrigger} type="button" className="auth-terms-trigger" aria-haspopup="dialog" onClick={() => termsDialog.current?.showModal()}>Terms and Conditions</button>.</span>
          </div>
          {errors.termsAccepted && <span id="signup-terms-error" className="auth-field-error" role="alert">{errors.termsAccepted}</span>}

          <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? 'Creating account…' : <>Create account <ArrowRight size={18} aria-hidden="true" /></>}</button>
          <p className="auth-form-footer">Already have an account? <Link className="auth-inline-link" to="/login">Log in</Link></p>
          {success && <button type="button" className="auth-inline-link" onClick={() => navigate('/login')} style={{ display: 'block', margin: '10px auto 0', border: 0, background: 'none' }}>Continue to login</button>}
        </form>
      </section>
    </div>
    <TermsDialog dialogRef={termsDialog} onClose={() => termsTrigger.current?.focus()} />
  </main>
}
