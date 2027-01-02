import { UserRound, BriefcaseBusiness, Wallet, Gauge, CalendarCheck, Info, ArrowRight } from 'lucide-react'
import './Eligibility.css'

const criteria = [
  { icon: UserRound, label: 'Age', description: 'Meet the lender’s minimum and maximum age requirements at application and loan maturity.' },
  { icon: BriefcaseBusiness, label: 'Employment', description: 'Salaried, self-employed and professional applicants may qualify based on their income and employment stability.' },
  { icon: Wallet, label: 'Income & Employer', description: 'Lenders assess regular income, employment or business history and their applicable minimum income requirements.' },
  { icon: Gauge, label: 'Credit Score', description: 'Your credit history and repayment behaviour can affect eligibility and the terms offered by lenders.' },
  { icon: CalendarCheck, label: 'Existing EMIs', description: 'Current loan repayments and other credit obligations are considered when assessing repayment capacity.' },
]

export default function Eligibility() {
  return (
    <section id="personal-loan-eligibility" className="pl-eligibility" aria-labelledby="pl-eligibility-title">
      <h2 id="pl-eligibility-title" className="pl-title">Eligibility for Personal Loan</h2>
      <p className="pl-eligibility-intro">Personal loan eligibility varies by lender. Here are common factors that may be considered during an application.</p>
      <div className="pl-eligibility-panel">
        <ul className="pl-eligibility-list">
          {criteria.map(({ icon: Icon, label, description }) => (
            <li key={label}>
              <span className="pl-eligibility-check"><Icon size={23} aria-hidden="true" /></span>
              <div><h3>{label}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
        <div className="pl-eligibility-note">
          <Info size={19} aria-hidden="true" />
          <p>These are indicative factors, not guaranteed approval criteria. Actual requirements and terms depend on the lender and loan product.</p>
          <a href="#personal-loan-calculator">Explore the calculator <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
