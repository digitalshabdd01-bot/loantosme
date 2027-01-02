import { FileText, X } from 'lucide-react'
import { COMPANY_NAME } from '../../config/company.js'

const sections = [
  ['Account registration', 'Provide accurate information when creating your account. Keep your account details up to date and use only an account that belongs to you.'],
  ['Account security', 'Keep your password confidential. Do not share your login credentials or allow another person to use your account. Sign out when using a shared device.'],
  ['Financial information', 'The website provides information about financial products. Product availability, eligibility, interest rates, fees and approval depend on the relevant provider. Creating an account does not guarantee a loan or other financial product.'],
  ['Responsible use', 'Do not use the website to impersonate others, submit false information, attempt unauthorized access or interfere with its operation.'],
  ['Personal information', 'The account registration form requests your name, email address and mobile number. Your password is stored as a hash. Review the final Privacy Policy before providing personal information.'],
]

export default function TermsDialog({ dialogRef, onClose }) {
  return (
    <dialog ref={dialogRef} className="auth-terms-dialog" aria-labelledby="auth-terms-title" onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) event.currentTarget.close()
    }}>
      <div className="auth-terms-shell">
        <header className="auth-terms-header">
          <span className="auth-terms-icon"><FileText size={23} aria-hidden="true" /></span>
          <div><h2 id="auth-terms-title">Terms and Conditions</h2><p>{COMPANY_NAME} · Account usage</p></div>
          <button type="button" className="auth-terms-close" aria-label="Close terms and conditions" onClick={() => dialogRef.current?.close()}><X size={22} aria-hidden="true" /></button>
        </header>
        <div className="auth-terms-body" tabIndex={0} aria-label="Terms and conditions text">
          <p className="auth-terms-draft"><strong>Draft for review.</strong> Final Terms and Conditions and Privacy Policy have not yet been published. This preview is not a final agreement or a substitute for those policies.</p>
          {sections.map(([title, description], index) => (
            <section key={title}>
              <h3>{index + 1}. {title}</h3>
              <p>{description}</p>
            </section>
          ))}
        </div>
        <footer className="auth-terms-footer">
          <button type="button" className="auth-terms-done" onClick={() => dialogRef.current?.close()}>Close</button>
        </footer>
      </div>
    </dialog>
  )
}
