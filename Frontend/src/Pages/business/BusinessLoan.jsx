import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, Check, ChevronRight,
  ClipboardCheck, FileText, HandCoins, HeartPulse, Layers3, Percent,
  SearchCheck, ShieldCheck, Store, Wallet, Zap, Milk, Sprout, Rocket, Bird, ChartNoAxesColumnIncreasing, Calculator,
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
  { label: 'Dairy Farming Loan', icon: Milk },
  { label: 'Small Business Loan', icon: Store },
  { label: 'Goat Farming Loan', icon: Sprout },
  { label: 'Startups Loan', icon: Rocket },
  { label: 'Poultry Farm Loan', icon: Bird },
  { label: 'Professional Loan', icon: BriefcaseBusiness },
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
        <button type="button" className="bl-button bl-button-primary" disabled title="Applications are coming soon">Apply Now <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
      <div className="bl-hero-visual">
        <img className="bl-hero-image" src={heroImage} alt="Small business owner reviewing a growth chart at his shop desk" width="1672" height="941" fetchPriority="high" />
        <small className="bl-hero-disclaimer">Illustrative example. Loan terms depend on the lender.</small>
      </div>
      <div className="bl-hero-notes">
        <div className="bl-hero-badge bl-hero-badge-goal" aria-label="Made for your next move">
          <span className="bl-hero-check"><Check aria-hidden="true" /></span>
          <strong>Made for your<br /><span>next move</span></strong>
        </div>
        <div className="bl-hero-badge bl-hero-badge-features" aria-label="Flexible financing, simple process, growth focused">
          <span><Check aria-hidden="true" />Flexible financing</span>
          <span><Check aria-hidden="true" />Simple process</span>
          <span><Check aria-hidden="true" />Growth focused</span>
        </div>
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
    <img src={overviewImage} alt="Notebook with a rising business growth chart on an office desk" loading="lazy" decoding="async" width="1672" height="941" />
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
    <h2 id="bl-path-title">A Simple Path <span>to Funding</span></h2>
    <div className="bl-path-content"><p>Get started in three clear steps</p>
    <ol className="bl-steps">
      {steps.map(({ icon: Icon, label }, index) =>
        <li key={label}>
          <span className="bl-step-icon"><Icon aria-hidden="true" /><b>{index + 1}</b></span>
          <strong>{label}</strong>
          {index < steps.length - 1 && <ArrowRight className="bl-step-arrow" aria-hidden="true" />}
        </li>
      )}
    </ol></div>
  </section>
}

function Categories() {
  return <section className="bl-container bl-categories" aria-labelledby="bl-categories-title">
    <h2 id="bl-categories-title" className="bl-section-title">Explore Business Loan <span>Categories</span></h2>
    <div className="bl-category-grid">
      <article className="bl-category bl-schemes">
        <h3><FileText aria-hidden="true" />By Schemes<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ol>{schemes.map(({ label, icon: Icon }) =>
          <li key={label}><Icon aria-hidden="true" /><span>{label}</span><ChevronRight aria-hidden="true" className="bl-row-arrow" /></li>
        )}</ol>
      </article>
      <article className="bl-category bl-needs">
        <h3><Wallet aria-hidden="true" />By Need<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ul>{needs.map(({ label, icon: Icon }) =>
          <li key={label}><Icon aria-hidden="true" /><span>{label}</span><ChevronRight className="bl-row-arrow" aria-hidden="true" /></li>
        )}</ul>
      </article>
      <article className="bl-category bl-professions">
        <h3><BriefcaseBusiness aria-hidden="true" />By Profession<ArrowRight aria-hidden="true" className="bl-category-arrow" /></h3>
        <ul>
          <li><Calculator aria-hidden="true" /><span>Loan for CA</span><ChevronRight aria-hidden="true" className="bl-row-arrow" /></li>
          <li><HeartPulse aria-hidden="true" /><span>Loan for Doctors</span><ChevronRight aria-hidden="true" className="bl-row-arrow" /></li>
        </ul>
      </article>
    </div>
  </section>
}

function ApplyBanner() {
  return <section className="bl-container bl-apply" aria-labelledby="bl-apply-title">
    <ChartNoAxesColumnIncreasing aria-hidden="true" className="bl-apply-icon" />
    <div><h2 id="bl-apply-title">Ready to <span>Grow Your Business?</span></h2><p>Apply for a Business Loan today and get quick approval.</p></div>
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
