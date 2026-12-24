import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, Check, ChevronRight,
  ClipboardCheck, FileText, HandCoins, HeartPulse, Layers3, Percent,
  SearchCheck, ShieldCheck, Store, Wallet, Zap,
} from 'lucide-react'
import heroImage from './assets/hero-shop-owner.png'
import overviewImage from './assets/overview.png'
import './BusinessLoan.css'

const benefits = [
  { icon: Zap, title: 'Fast Approval', detail: 'Get funds quickly' },
  { icon: Percent, title: 'Competitive Rates', detail: 'Transparent & affordable' },
  { icon: FileText, title: 'Minimal Documents', detail: 'Hassle-free process' },
  { icon: ShieldCheck, title: 'Secure & Trusted', detail: 'Your data is safe with us' },
]

const schemes = [
  'Dairy Farming Loan', 'Small Business Loan', 'Goat Farming Loan',
  'Startups Loan', 'Poultry Farm Loan', 'Professional Loan',
]

const needs = [
  { label: 'Mudra Loan', icon: HandCoins },
  { label: 'PMEGP Loan', icon: Store },
  { label: 'Letter of Credit', icon: FileText },
  { label: 'CGTMSE Loan', icon: ShieldCheck },
  { label: 'Overdraft Loan', icon: Wallet },
  { label: 'Working Capital Loan', icon: Layers3 },
]

function Hero() {
  return <section className="bl-hero" aria-labelledby="bl-hero-title">
    <div className="bl-hero-inner">
      <nav className="bl-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight aria-hidden="true" />
        <Link to="/#products">Loans</Link><ChevronRight aria-hidden="true" />
        <span aria-current="page">Business Loan</span>
      </nav>
      <div className="bl-hero-copy">
        <span className="bl-hero-tag">Business Loan</span>
        <h1 id="bl-hero-title">Fuel Your Business<br />Growth with a<br /><span>Business Loan</span></h1>
        <p>Flexible financing for startups, MSMEs and growing businesses.</p>
      </div>
      <div className="bl-hero-visual">
        <img className="bl-hero-image" src={heroImage} alt="Small business owner reviewing a growth chart at his shop desk" />
        <div className="bl-hero-badge bl-hero-badge-goal" aria-label="Made for your next move">
          <span className="bl-hero-check"><Check aria-hidden="true" /></span>
          <strong>Made for your<br /><span>next move</span></strong>
        </div>
        <div className="bl-hero-badge bl-hero-badge-features" aria-label="Flexible financing, simple process, growth focused">
          <span><Check aria-hidden="true" />Flexible financing</span>
          <span><Check aria-hidden="true" />Simple process</span>
          <span><Check aria-hidden="true" />Growth focused</span>
        </div>
        <small className="bl-hero-disclaimer">Illustrative example. Loan terms depend on the lender.</small>
      </div>
    </div>
  </section>
}

function Benefits() {
  return <section className="bl-container bl-benefits" aria-label="Business loan benefits">
    {benefits.map(({ icon: Icon, title, detail }) =>
      <div className="bl-benefit" key={title}>
        <Icon aria-hidden="true" />
        <div><strong>{title}</strong><span>{detail}</span></div>
      </div>
    )}
  </section>
}

function Overview() {
  return <section className="bl-container bl-overview" aria-labelledby="bl-overview-title">
    <img src={overviewImage} alt="Notebook with a rising business growth chart on an office desk" loading="lazy" />
    <div className="bl-overview-copy">
      <h2 id="bl-overview-title" className="bl-section-title">Overview</h2>
      <p>A Business Loan provides financial support to meet your business needs, such as working capital, expansion, equipment purchase, or managing day-to-day operations.</p>
      <ul className="bl-check-list">
        <li><Check aria-hidden="true" />Quick access to funds</li>
        <li><Check aria-hidden="true" />Simple and digital application</li>
        <li><Check aria-hidden="true" />Flexible repayment options</li>
      </ul>
    </div>
  </section>
}

function FundingPath() {
  const steps = [
    { icon: ClipboardCheck, label: 'Share your needs' },
    { icon: SearchCheck, label: 'Explore options' },
    { icon: BadgeCheck, label: 'Apply with confidence' },
  ]
  return <section className="bl-container bl-path" aria-labelledby="bl-path-title">
    <h2 id="bl-path-title">A Simple Path to Funding</h2>
    <p>Get started in three clear steps</p>
    <ol className="bl-steps">
      {steps.map(({ icon: Icon, label }, index) =>
        <li key={label}>
          <span className="bl-step-icon"><Icon aria-hidden="true" /></span>
          <strong><span>{index + 1}.</span> {label}</strong>
        </li>
      )}
    </ol>
  </section>
}

function Categories() {
  return <section className="bl-container bl-categories" aria-labelledby="bl-categories-title">
    <h2 id="bl-categories-title" className="bl-section-title">Explore Business Loan Categories</h2>
    <div className="bl-category-grid">
      <article className="bl-category bl-schemes">
        <h3><FileText aria-hidden="true" />By Schemes<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ol>{schemes.map((scheme, index) =>
          <li key={scheme}><span className="bl-scheme-number">{String(index + 1).padStart(2, '0')}</span><span>{scheme}</span><ChevronRight aria-hidden="true" /></li>
        )}</ol>
      </article>
      <article className="bl-category bl-needs">
        <h3><Wallet aria-hidden="true" />By Need<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ul>{needs.map(({ label, icon: Icon }) =>
          <li key={label}><Icon aria-hidden="true" /><span>{label}</span></li>
        )}</ul>
      </article>
      <article className="bl-category bl-professions">
        <h3><BriefcaseBusiness aria-hidden="true" />By Profession<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ul>
          <li><span className="bl-profession-icon"><BriefcaseBusiness aria-hidden="true" /></span><strong>Loan for CA</strong><ChevronRight aria-hidden="true" /></li>
          <li><span className="bl-profession-icon"><HeartPulse aria-hidden="true" /></span><strong>Loan for Doctors</strong><ChevronRight aria-hidden="true" /></li>
        </ul>
      </article>
    </div>
  </section>
}

function ApplyBanner() {
  return <section className="bl-container bl-apply" aria-labelledby="bl-apply-title">
    <Store aria-hidden="true" className="bl-apply-icon" />
    <div><h2 id="bl-apply-title">Ready to Grow Your Business?</h2><p>Apply for a Business Loan today and get quick approval.</p></div>
    <button type="button" className="bl-button bl-button-light" disabled title="Applications are coming soon">Apply Now <ArrowRight size={18} /></button>
  </section>
}

export default function BusinessLoan() {
  useEffect(() => { document.title = 'Business Loan | Loan to SME' }, [])
  return <main className="business-loan">
    <Hero />
    <Benefits />
    <Overview />
    <FundingPath />
    <Categories />
    <ApplyBanner />
  </main>
}
