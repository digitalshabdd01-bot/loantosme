import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeftRight, ArrowRight, Building2, CalendarDays, Check, Coins,
  FileText, House, Laptop, MapPin, PaintRoller, Percent,
} from 'lucide-react'
import heroImage from './assets/hero.webp'
import overviewImage from './assets/overview.webp'
import './HomeLoan.css'

const benefits = [
  { icon: CalendarDays, label: 'Flexible Tenure' },
  { icon: Percent, label: 'Competitive Rates' },
  { icon: FileText, label: 'Simple Documents' },
  { icon: Laptop, label: 'Digital Application' },
]

const options = [
  { icon: House, title: 'Home Purchase Loan', description: 'Finance your dream home with ease.', detail: 'A purchase loan can help finance an eligible new or resale residential property.' },
  { icon: PaintRoller, title: 'Home Renovation Loan', description: 'Upgrade and add value to your home.', detail: 'Explore financing for eligible repairs, improvements and renovations to an existing home.' },
  { icon: Building2, title: 'Home Construction Loan', description: 'Build your home the way you envision it.', detail: 'Construction loans can fund an eligible residential build, often in stages as work progresses.' },
  { icon: MapPin, title: 'Plot Loan', description: 'Buy a residential plot for your future home.', detail: 'A plot loan may help purchase eligible residential land. Lenders may set construction timelines.' },
  { icon: Coins, title: 'Top Up Home Loan', description: 'Get additional funds on your existing home loan.', detail: 'Eligible existing borrowers may be able to access additional funding, subject to lender terms.' },
  { icon: ArrowLeftRight, title: 'Balance Transfer', description: 'Move your existing home loan to a better option.', detail: 'A balance transfer moves an existing home loan to another lender. Compare rates and fees before switching.' },
]

export default function HomeLoan() {
  useEffect(() => {
    document.title = 'Home Loan | Loan to SME'
  }, [])

  return (
    <main className="home-loan">
      <section className="hl-hero" aria-labelledby="hl-title">
        <img className="hl-hero-image" src={heroImage} alt="" fetchPriority="high" />
        <div className="hl-container hl-hero-content">
          <span className="hl-kicker">Home Loans</span>
          <h1 id="hl-title">A home of your<br className="hl-desktop-break" /> own starts here</h1>
          <p>Explore flexible home loans for buying, building and renovating.</p>
          <div className="hl-actions">
            <a className="hl-button hl-primary" href="#home-loan-options">Explore Home Loans</a>
            <Link className="hl-button hl-outline" to="/#calculators">Check Eligibility</Link>
          </div>
        </div>
      </section>

      <div className="hl-container hl-body">
        <section className="hl-benefits" aria-label="Home loan features">
          {benefits.map(({ icon: Icon, label }) => (
            <div className="hl-benefit" key={label}><Icon aria-hidden="true" /><strong>{label}</strong></div>
          ))}
        </section>

        <section className="hl-overview" aria-labelledby="hl-overview-title">
          <div>
            <h2 id="hl-overview-title">Home Loan Overview</h2>
            <p>A Home Loan helps you turn your dream home into reality with access to funds, flexible repayment options and a digital experience on Loan to SME.</p>
            <ul>
              <li><Check aria-hidden="true" />Finance for buying, building or renovating a home</li>
              <li><Check aria-hidden="true" />Flexible repayment tenure to suit your needs</li>
              <li><Check aria-hidden="true" />Explore the application process online</li>
            </ul>
          </div>
          <img src={overviewImage} alt="House keys on architectural plans" loading="lazy" />
        </section>

        <section id="home-loan-options" className="hl-options" aria-labelledby="hl-options-title">
          <p className="hl-eyebrow">Loan Categories</p>
          <h2 id="hl-options-title">Explore Home Loan Options</h2>
          <div className="hl-card-grid">
            {options.map(({ icon: Icon, title, description, detail }) => (
              <details className="hl-card" key={title}>
                <summary>
                  <Icon className="hl-card-icon" aria-hidden="true" />
                  <span className="hl-card-title">{title}</span>
                  <span className="hl-card-description">{description}</span>
                  <ArrowRight className="hl-card-arrow" aria-hidden="true" />
                </summary>
                <p className="hl-card-detail">{detail}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="hl-apply" aria-labelledby="hl-apply-title">
          <House aria-hidden="true" />
          <h2 id="hl-apply-title">Ready to find your home loan?</h2>
          <Link className="hl-button hl-apply-button" to="/#app">Apply Now <ArrowRight size={18} aria-hidden="true" /></Link>
        </section>
      </div>
    </main>
  )
}
