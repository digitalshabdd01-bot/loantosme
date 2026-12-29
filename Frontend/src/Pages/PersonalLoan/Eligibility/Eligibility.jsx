import { Check } from 'lucide-react'
import './Eligibility.css'

const criteria = [
  {
    label: 'Age',
    description: '21 to 60 years.',
  },
  {
    label: 'Employment',
    description: 'Salaried, self-employed or self-employed professionals (doctors, CAs, etc. running their own practice) with a stable income.',
  },
  {
    label: 'Income & Employer',
    description: 'Starting at ₹25,000 (net monthly) for salaried applicants. A minimum annual income of ₹3–3.6 lakh may be needed for self-employed borrowers. For salaried applicants, the employer plays an important role. Government employees or those employed with MNCs and large and reputed organisations may be preferred. A minimum of 2 years of work experience may be required.',
  },
  {
    label: 'Credit score',
    description: 'Applicants with scores of 760 or above may qualify for favourable offers, while a score of 730 or above may improve the chances of approval. Some NBFCs may consider lower scores at higher interest rates. A score below 700 may make it more difficult to qualify for a loan.',
  },
  {
    label: 'Current EMI',
    description: 'Your total EMI and credit card obligations, including those of the new loan, may need to stay within 55% of your in-hand monthly income, depending on the lender.',
  },
]

export default function Eligibility() {
  return (
    <section id="personal-loan-eligibility" className="pl-eligibility" aria-labelledby="pl-eligibility-title">
      <h2 id="pl-eligibility-title" className="pl-title">Eligibility for Personal Loan</h2>
      <div className="pl-eligibility-panel">
        <p className="pl-eligibility-intro">Eligibility depends on the lender. Each lender may have its own eligibility requirements. An applicant may have to fulfil the following indicative requirements to be eligible for a personal loan.</p>
        <ul className="pl-eligibility-list">
          {criteria.map(({ label, description }) => (
            <li key={label}>
              <span className="pl-eligibility-check" aria-hidden="true"><Check size={14} strokeWidth={2.8} /></span>
              <p><strong>{label}:</strong> {description}</p>
            </li>
          ))}
        </ul>
        <p className="pl-eligibility-note">These figures are illustrative, not universal eligibility rules. Actual age limits, income, credit score and repayment requirements vary by lender and product.</p>
      </div>
    </section>
  )
}
