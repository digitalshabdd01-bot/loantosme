import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight, ArrowRight, Building2, CalendarDays, Check, Coins,
  FileText, Globe, House, Laptop, MapPin, PaintRoller, Percent, UserRound, BriefcaseBusiness, Layers3, ShieldCheck,
} from 'lucide-react'
import heroImage from './assets/hero-couple.webp'
import overviewImage from './assets/overview.webp'
import './HomeLoan.css'

const benefits = [
  { icon: CalendarDays, label: 'Flexible Tenure' },
  { icon: Percent, label: 'Competitive Rates' },
  { icon: FileText, label: 'Simple Documents' },
  { icon: Laptop, label: 'Digital Application' },
]

const purchaseOption = { id: 'home-purchase-loan', icon: House, title: 'Home Loan', description: 'Explore home purchase financing.', detail: 'A purchase loan can help finance an eligible new or resale residential property.' }
const transferOption = { id: 'home-loan-balance-transfer', icon: ArrowLeftRight, title: 'Home Loan Balance Transfer', description: 'Explore a transfer for your existing home loan.', detail: 'A balance transfer moves an existing home loan to another lender. Compare rates and fees before switching.' }

const schemeOptions = [
  { id: 'home-renovation-loan', icon: PaintRoller, title: 'Home Renovation Loan', description: 'Upgrade and add value to your home.', detail: 'Explore financing for eligible repairs, improvements and renovations to an existing home.' },
  { id: 'plot-loan', icon: MapPin, title: 'Plot Loan', description: 'Buy a residential plot for your future home.', detail: 'A plot loan may help purchase eligible residential land. Lenders may set construction timelines.' },
  { id: 'top-up-home-loan', icon: Coins, title: 'Top Up Home Loan', description: 'Get additional funds on your existing home loan.', detail: 'Eligible existing borrowers may be able to access additional funding, subject to lender terms.' },
  { id: 'home-construction-loan', icon: Building2, title: 'Home Construction Loan', description: 'Build your home the way you envision it.', detail: 'Construction loans can fund an eligible residential build, often in stages as work progresses.' },
  { id: 'nri-home-loan', icon: Globe, title: 'NRI Home Loan', description: 'Explore home financing options for NRIs.', detail: 'NRI borrowers can explore residential property financing in India. Documentation and eligibility vary by lender.' },
  { id: 'home-extension-loan', icon: House, title: 'Home Extension Loan', description: 'Finance additional space in your home.', detail: 'An extension loan may help fund eligible additions to an existing residential property.' },
]

const professionOptions = [
  { id: 'home-loan-self-employed', icon: BriefcaseBusiness, title: 'Home Loan for Self Employed', description: 'Explore financing for self-employed applicants.', detail: 'Lenders may review business income, tax returns and financial statements when assessing self-employed applicants.' },
  { id: 'home-loan-women', icon: UserRound, title: 'Home Loan for Women', description: 'Explore home loan options for women borrowers.', detail: 'Some lenders offer special terms to eligible women borrowers. Check individual lender requirements.' },
]

const overviewOptions = [
  { id: 'home-loan-interest-rates', icon: Percent, title: 'Home Loan Interest Rates', description: 'Understand home loan rate options.', detail: 'Home loan rates may be fixed or floating. Actual rates depend on the lender, credit profile and loan terms.' },
  { id: 'home-loan-low-cibil', icon: ShieldCheck, title: 'Home Loan Low CIBIL Score', description: 'Explore credit score considerations.', detail: 'A lower credit score can affect eligibility and pricing. Review your credit report and compare lender requirements before applying.' },
]

const categories = [
  {
    title: 'Overview', icon: FileText,
    items: [
      purchaseOption, overviewOptions[0], transferOption, overviewOptions[1],
    ],
  },
  {
    title: 'By Schemes', icon: Layers3,
    items: schemeOptions,
  },
  { title: 'By Profession', icon: BriefcaseBusiness, items: professionOptions },
]

function LoanCategories() {
  return <div className="hl-category-grid">
    {categories.map(({ title, icon: CategoryIcon, items }) => (
      <section className="hl-category" key={title} aria-label={title}>
        <h3><CategoryIcon aria-hidden="true" />{title}</h3>
        <div className="hl-category-items">
          {items.map(({ id, icon: Icon, title: label, description, detail }) => (
            <details className="hl-card" id={id} key={id}>
              <summary>
                <Icon className="hl-card-icon" aria-hidden="true" />
                <span className="hl-card-copy">
                  <span className="hl-card-title">{label}</span>
                  <span className="hl-card-description">{description}</span>
                </span>
                <ArrowRight className="hl-card-arrow" aria-hidden="true" />
              </summary>
              <p className="hl-card-detail">{detail}</p>
            </details>
          ))}
        </div>
      </section>
    ))}
  </div>
}

export default function HomeLoan() {
  const location = useLocation()
  useEffect(() => {
    document.title = 'Home Loan | Loan to SME'
  }, [])

  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    if (target instanceof HTMLDetailsElement) target.open = true
    target.scrollIntoView()
  }, [location.hash, location.key])

  return (
    <main className="home-loan">
      <section className="hl-hero" aria-labelledby="hl-title">
        <img className="hl-hero-image" src={heroImage} alt="" fetchPriority="high" />
        <div className="hl-container hl-hero-content">
          <span className="hl-kicker">Home Loan</span>
          <h1 id="hl-title">Find the Right <span>Home Loan</span> for Your Dream Home</h1>
          <p>Explore home loans with flexible repayment options and competitive interest rates.</p>
          <div className="hl-actions">
            <Link className="hl-button hl-primary" to="/#app">Apply Now <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link className="hl-button hl-outline" to="/#calculators">Check Eligibility</Link>
          </div>
        </div>
        <div className="hl-hero-badges" aria-label="Illustrative home loan highlights">
          <div className="hl-hero-approved"><span><Check aria-hidden="true" /></span><strong>Home Loan<br />Approved</strong></div>
          <div className="hl-hero-features">
            {['Flexible Tenure', 'Simple Documents', 'Digital Application'].map((label) => (
              <div key={label}><Check aria-hidden="true" />{label}</div>
            ))}
          </div>
        </div>
      </section>

      <div className="hl-container hl-body">
        <section className="hl-benefits" aria-label="Home loan features">
          {benefits.map(({ icon: Icon, label }) => (
            <div className="hl-benefit" key={label}><Icon aria-hidden="true" /><strong>{label}</strong></div>
          ))}
        </section>

        <section className="hl-overview" id="home-loan-overview" aria-labelledby="hl-overview-title">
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
          <LoanCategories />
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
