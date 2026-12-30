import { ArrowLeft, MailQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Auth.css'

export default function PasswordRecoveryPending() {
  return <main className="auth-pending">
    <section className="auth-pending-card">
      <span className="auth-pending-icon"><MailQuestion size={25} aria-hidden="true" /></span>
      <h1>Password recovery</h1>
      <p>Password recovery email delivery is still being verified for this local development environment. Please return to login for now.</p>
      <Link className="auth-inline-link" to="/login"><ArrowLeft size={15} style={{ verticalAlign: 'middle' }} /> Back to login</Link>
    </section>
  </main>
}
