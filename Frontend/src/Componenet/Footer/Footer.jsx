import { COMPANY_NAME, COMPANY_SOCIALS } from '../../config/company.js'
import './Footer.css'
import Logo from '../Logo/Logo'
import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-about">
         <Link to="/"><Logo /></Link> 
          <p>
            India’s personal finance marketplace for loans, credit cards, investments, and credit health.
          </p>
          {COMPANY_SOCIALS.length > 0 && <div className="socials">
            {COMPANY_SOCIALS.map(({ label, url, symbol }) => <a key={label} href={url} aria-label={label} target="_blank" rel="noreferrer">{symbol}</a>)}
          </div>}
        </div>
        <div className="footer-group">
          <h3>Products</h3>
          <Link to="/#products">Personal Loan</Link>
          <Link to="/home-loan">Home Loan</Link>
          <Link to="/business-loan">Business Loan</Link>
          <Link to="/other-loans">Other Loans</Link>
          <Link to="/#products">Credit Cards</Link>
          <Link to="/#products">Investments</Link>
        </div>
        <div className="footer-group">
          <h3>Tools &amp; Calculators</h3>
          <Link to="/#calculators">Loan EMI Calculator</Link>
          <Link to="/#calculators">Loan Eligibility Calculator</Link>
          <Link to="/#calculators">SIP Calculator</Link>
          <Link to="/#calculators">FD Calculator</Link>
          <Link to="/#calculators">Credit Card EMI Calculator</Link>
        </div>
        <div className="footer-group">
          <h3>Resources</h3>
          <Link to="/#products">Credit Score Guide</Link>
          <Link to="/#products">Loan Guide</Link>
          <Link to="/#products">Credit Card Guide</Link>
          <Link to="/#products">Investment Guide</Link>
          <Link to="/#products">Personal Finance Blog</Link>
        </div>
        <div className="footer-group">
          <h3>Company</h3>
          <Link to="/#products">About Us</Link>
          <Link to="/#products">Careers</Link>
          <Link to="/#products">Contact Us</Link>
          <Link to="/#products">Partner With Us</Link>
       

        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span>
        <div>
          <Link to="/#top">Terms of Use</Link>
          <Link to="/#top">Privacy Policy</Link>
          <Link to="/#top">Grievance Redressal</Link>
        
        </div>
      </div>
    </div>
  </footer>
}
