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
          <div className="socials">
            <a href="https://www.facebook.com/PaisaBazaarIndia" aria-label="Facebook" target="_blank" rel="noreferrer">f</a>
            <a href="https://www.linkedin.com/company/paisabazaar/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
            <a href="https://x.com/PaisaBazaar_in" aria-label="X" target="_blank" rel="noreferrer">𝕏</a>
            <a href="https://www.youtube.com/@Paisabazaar" aria-label="YouTube" target="_blank" rel="noreferrer">▶</a>
            <a href="https://www.instagram.com/paisabazaar/" aria-label="Instagram" target="_blank" rel="noreferrer">◎</a>
          </div>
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
        <span>© 2026 Paisabazaar. All rights reserved.</span>
        <div>
          <Link to="/#top">Terms of Use</Link>
          <Link to="/#top">Privacy Policy</Link>
          <Link to="/#top">Grievance Redressal</Link>
        
        </div>
      </div>
    </div>
  </footer>
}
