import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Bike, CarFront, ChevronRight, ChevronDown, Coins, Gem,
  GraduationCap, House, LayoutGrid, ShieldCheck, X,
  Laptop, Search, ClipboardCheck,
  IndianRupee, FileText, Target, UserRound, Wallet,
} from 'lucide-react'
import heroImage from './assets/hero.webp'
import educationImage from './assets/education.webp'
import carImage from './assets/car.webp'
import goldImage from './assets/gold.webp'
import propertyImage from './assets/property.webp'
import bikeImage from './assets/two-wheeler.webp'
import microImage from './assets/micro.webp'
import againstCarImage from './assets/against-car.webp'
import applyImage from './assets/apply.webp'
import './otherLoans.css'

const loanRoutes = [
  { id: 'education', title: 'Education Loan', description: 'Explore ways to finance higher education.', icon: GraduationCap, image: educationImage, detail: 'Education financing may cover tuition and eligible study expenses. Check the institution, course, repayment terms and any co-applicant requirements with the lender.' },
  { id: 'vehicle', title: 'Car Loan', description: 'See financing options for a new or used car.', icon: CarFront, image: carImage, detail: 'Compare down payments, interest rates, repayment periods and vehicle eligibility before choosing a car loan.' },
  { id: 'gold', title: 'Gold Loan', description: 'Find out how eligible gold can support your plans.', icon: Gem, image: goldImage, detail: 'A gold loan uses eligible gold as collateral. The lender assesses its value and sets the loan amount, charges and repayment terms.' },
  { id: 'property', title: 'Loan Against Property', description: 'Explore funding by using your property as security.', icon: House, image: propertyImage, detail: 'Property-backed financing depends on the property valuation, title documents, income and lender requirements. Review the risk to the pledged property.' },
  { id: 'two-wheeler', title: 'Two-Wheeler Loan', description: 'Explore financing for a new two-wheeler.', icon: Bike, image: bikeImage, detail: 'Compare vehicle prices, down payments, loan terms and total borrowing costs when choosing two-wheeler financing.' },
  { id: 'vehicle', title: 'Loan Against Car', description: 'See loan options backed by a vehicle you own.', icon: CarFront, image: againstCarImage, detail: 'A loan against an existing car uses an eligible vehicle as security. Loan availability depends on ownership, vehicle condition and the lender’s assessment.' },
  { id: 'micro', title: 'Micro Loan', description: 'Consider smaller loans for short-term needs.', icon: Coins, image: microImage, detail: 'Smaller loans can help meet eligible short-term needs. Check the total cost, repayment schedule and whether the loan is affordable.' },
]

const journey = [
  { icon: Laptop, title: 'Apply Online', text: 'Submit the required application.' },
  { icon: Search, title: 'Verification', text: 'The lender reviews your details and documents.' },
  { icon: ClipboardCheck, title: 'Loan Decision', text: 'The lender assesses eligibility and terms.' },
  { icon: Coins, title: 'Disbursal', text: 'Funds are released if approved and conditions are met.' },
]

const steps = [
  { icon: FileText, title: 'Share Your Details', text: 'Prepare basic personal or business information.' },
  { icon: ClipboardCheck, title: 'Check Eligibility', text: 'Compare lender-specific requirements.' },
  { icon: IndianRupee, title: 'Apply with the Lender', text: 'Review terms and complete the application.' },
]

const faqs = [
  ['What types of other loans do you offer?', 'Explore education, car, gold, property-backed, two-wheeler, vehicle-backed and micro loan information on this page. Availability depends on the lender.'],
  ['Who is eligible to apply for these loans?', 'Eligibility varies by lender and product. Age, residency, income, credit history and any collateral can affect eligibility.'],
  ['What documents are required?', 'Common requirements may include identity and address proof, income records, bank statements and loan-specific documents. Ask your chosen lender for its checklist.'],
  ['How long does the approval process take?', 'Processing times vary with the lender, product, verification and completeness of your application. An approval time is not guaranteed.'],
  ['Can I prepay or close the loan early?', 'Prepayment and foreclosure options depend on the loan agreement and applicable rules. Review any charges and restrictions before borrowing.'],
  ['Are the interest rates and charges different for each loan type?', 'Yes. Rates and fees can vary by product, lender, borrower profile, collateral and tenure. Compare the total cost, not just the advertised rate.'],
]

function LoanActions({ light = false }) {
  return <div className={'ol-actions' + (light ? ' ol-actions-light' : '')}>
    <a className="ol-button ol-primary" href="#loan-routes">Apply Now <ArrowRight size={17} aria-hidden="true" /></a>
    <a className="ol-button ol-outline" href="#other-loan-faq">Check Eligibility</a>
  </div>
}

function LoanCard({ loan, onKnowMore }) {
  const Icon = loan.icon
  return <article className="ol-card">
    <div className="ol-card-photo"><img src={loan.image} alt="" loading="lazy" decoding="async" width="1200" height="600" /></div>
    <div className="ol-card-body">
      <span className="ol-card-icon"><Icon aria-hidden="true" /></span>
      <h3>{loan.title}</h3>
      <p>{loan.description}</p>
      <button type="button" className="ol-card-know-more" aria-haspopup="dialog" aria-label={`Know more about ${loan.title}`} onClick={() => onKnowMore(loan)}>
        Know More <ChevronDown size={15} aria-hidden="true" />
      </button>
    </div>
  </article>
}

function LoanModal({ loan, dialogRef, onClose }) {
  const Icon = loan?.icon

  return <dialog
    ref={dialogRef}
    className="ol-loan-dialog"
    aria-labelledby="ol-loan-dialog-title"
    onClose={onClose}
    onClick={(event) => {
      const dialog = event.currentTarget
      const { left, right, top, bottom } = dialog.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close()
    }}
  >
    {loan && <>
    <button type="button" className="ol-dialog-close" aria-label="Close loan details" onClick={() => dialogRef.current?.close()}><X aria-hidden="true" /></button>
    <img className="ol-dialog-photo" src={loan.image} alt="" width="1200" height="600" />
    <div className="ol-dialog-copy">
      <span className="ol-dialog-icon"><Icon aria-hidden="true" /></span>
      <h2 id="ol-loan-dialog-title">{loan.title}</h2>
      <p className="ol-dialog-description">{loan.description}</p>
      <p>{loan.detail}</p>
    </div>
    </>}
  </dialog>
}

export default function OtherLoans() {
  const pageRef = useRef(null)
  const [activeLoan, setActiveLoan] = useState(null)
  const dialogRef = useRef(null)
  const showLoan = (loan) => {
    setActiveLoan(loan)
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
  }

  useEffect(() => {
    const page = pageRef.current
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('ol-visible')
        observer.unobserve(target)
      })
    }, { threshold: 0.12 })
    page.querySelectorAll('.ol-reveal').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <main className="other-loans" ref={pageRef}>
    <section className="ol-hero" aria-labelledby="ol-hero-title">
      <div className="ol-hero-copy">
        <nav className="ol-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><ChevronRight aria-hidden="true" />
          <Link to="/#products">Loans</Link><ChevronRight aria-hidden="true" />
          <span aria-current="page">Other Loans</span>
        </nav>
        <div className="ol-hero-main">
        <span className="ol-kicker">OTHER LOANS</span>
        <h1 id="ol-hero-title">Explore Multiple Loan Options for <span>Your Financial Goals</span></h1>
        <p>Flexible, secured and unsecured loan options designed for your personal and business needs — all in one place.</p>
        <LoanActions />
        </div>
        <small className="ol-application-note">Choose a loan type to get started. Applications and eligibility decisions depend on the lender.</small>
      </div>
      <div className="ol-hero-photo">
        <img src={heroImage} alt="Woman comparing financial options on her laptop" width="1600" height="900" fetchPriority="high" />
        <div className="ol-hero-features">
          <span><LayoutGrid aria-hidden="true" /><strong>7 Loan Options</strong></span>
          <span><Wallet aria-hidden="true" /><strong>Secured & Unsecured</strong></span>
          <span><ShieldCheck aria-hidden="true" /><strong>Compare Loan Terms</strong></span>
        </div>
      </div>
    </section>

    <div className="ol-container">
      <section id="loan-routes" className="ol-section ol-options" aria-labelledby="ol-options-title">
        <h2 id="ol-options-title" className="ol-options-title">Choose a Loan Type</h2>
        <div className="ol-card-grid">
          {loanRoutes.map(loan => <LoanCard key={loan.title} loan={loan} onKnowMore={showLoan} />)}
        </div>
      </section>

      <section className="ol-section ol-journey ol-reveal" aria-labelledby="ol-journey-title">
        <div className="ol-side-heading"><h2 id="ol-journey-title">Your Loan Journey <span>With Us</span></h2><p>From choosing a loan to the lender’s final decision.</p></div>
        <ol className="ol-journey-track">
          {journey.map(({ icon: Icon, title, text }) => <li key={title}><span className="ol-journey-icon"><Icon aria-hidden="true" /></span><strong>{title}</strong><p>{text}</p></li>)}
        </ol>
      </section>
    </div>

    <section className="ol-how-band">
      <div className="ol-container ol-how ol-reveal">
        <img className="ol-how-photo" src={applyImage} alt="Couple reviewing loan information on a laptop" loading="lazy" decoding="async" width="1440" height="654" />
        <div className="ol-how-copy">
          <h2>How to <span>Apply</span></h2>
          <p>Explore your loan in three simple steps.</p>
          <ol className="ol-steps">
            {steps.map(({ icon: Icon, title, text }, index) => <li key={title}><span className="ol-step-icon"><b>{index + 1}</b><Icon aria-hidden="true" /></span><div><strong>{title}</strong><p>{text}</p></div>{index < steps.length - 1 && <ChevronRight className="ol-step-arrow" aria-hidden="true" />}</li>)}
          </ol>
        </div>
      </div>
    </section>

    <div className="ol-container">
      <section className="ol-section ol-stories ol-reveal">
        <div className="ol-side-heading"><h2>Customer <span>Stories</span></h2><p>Verified reviews will appear here when available.</p></div>
        <div className="ol-story-grid">
          {[
            { icon: GraduationCap, title: 'Planning higher education', text: 'Explore funding for eligible tuition and study expenses.' },
            { icon: CarFront, title: 'Buying a vehicle', text: 'Compare down payments and repayment costs.' },
            { icon: House, title: 'Using property as security', text: 'Review the terms and risks of secured borrowing.' },
          ].map(({ icon: Icon, title, text }) => <article key={title}><span className="ol-story-icon"><Icon aria-hidden="true" /></span><div><small>Example use case</small><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </section>

      <section id="other-loan-faq" className="ol-section ol-faq ol-reveal" aria-labelledby="ol-faq-title">
        <div className="ol-side-heading"><h2 id="ol-faq-title">Frequently <span>Asked Questions</span></h2><p>Find answers to common questions about other loans.</p></div>
        <div className="ol-faq-grid">
          {[0, 1].map(column => <div className="ol-faq-column" key={column}>
            {faqs.filter((_, index) => index % 2 === column).map(([question, answer], index) =>
              <details key={question} style={{ '--faq-order': index * 2 + column }}>
                <summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            )}
          </div>)}
        </div>
      </section>

      <section className="ol-section ol-final ol-reveal">
        <Target className="ol-final-icon" aria-hidden="true" />
        <div><h2>Apply for <span>Other Loans</span> Today</h2><p>Choose the right option for your financial goals.</p></div>
        <LoanActions light />
      </section>
    </div>
    <LoanModal loan={activeLoan} dialogRef={dialogRef} onClose={() => setActiveLoan(null)} />
  </main>
}
