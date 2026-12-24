import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.webp'
import './Hero.css'

export default function Hero() {
  return (
    <section className="pl-hero">
      <div className="container pl-hero-inner">
        <nav className="pl-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">›</span>
          <Link to="/#products">Loans</Link><span aria-hidden="true">›</span>
          <span aria-current="page">Personal Loan</span>
        </nav>
        <div className="pl-hero-layout">
          <div className="pl-hero-copy">
            <span className="pl-tag">Personal Loan</span>
            <h1>Get the Right <span>Personal Loan</span> for Your Needs</h1>
            <p>Explore personal loans with flexible repayment and competitive interest rates.</p>
          </div>
          <div className="pl-hero-photo">
            <img src={heroImage} alt="Man using a smartphone, with an illustrative personal loan approval example" />
            <small>Illustrative example. Approval and terms depend on the lender.</small>
          </div>
        </div>
      </div>
    </section>
  )
}
