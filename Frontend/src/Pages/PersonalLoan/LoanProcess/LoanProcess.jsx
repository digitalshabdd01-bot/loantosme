import { COMPANY_NAME } from '../../../config/company.js'
import { ArrowRight } from 'lucide-react'
import eligibility from './assets/eligibility.webp'
import compare from './assets/compare.webp'
import approval from './assets/approval.webp'
import disbursal from './assets/disbursal.webp'
import repayment from './assets/repayment.webp'
import './LoanProcess.css'

const steps = [
  {
    title: 'Check Your Eligibility',
    description: 'Find out the eligible loan amount based on your income, credit score, repayment capacity, etc.',
    photo: eligibility,
    alt: 'Man reviewing financial documents and using a laptop',
  },
  {
    title: 'Compare & Apply',
    description: 'Compare available offers from lenders based on all parameters and apply for the most suitable personal loan option.',
    photo: compare,
    alt: 'Customer discussing loan documents with an adviser',
  },
  {
    title: 'Get Loan Approval',
    description: 'The lender evaluates your application, verifies submitted documents and financial records, and decides whether to approve your loan.',
    photo: approval,
    alt: 'Financial professional reviewing an application',
  },
  {
    title: 'Final Disbursal',
    description: 'On completion of the required formalities, the lender disburses the approved loan amount to your bank account.',
    photo: disbursal,
    alt: 'Woman checking her smartphone at home',
  },
  {
    title: 'Repay Through EMIs',
    description: 'Repay your personal loan through monthly instalments comprising the principal and interest.',
    photo: repayment,
    alt: 'Couple planning monthly expenses with a calculator',
  },
]

export default function LoanProcess() {
  return (
    <section id="personal-loan-process" className="pl-process" aria-labelledby="pl-process-title">
      <h2 id="pl-process-title" className="pl-title">How Does a Personal Loan Work?</h2>
      <p className="pl-process-intro">Whether you're salaried or self-employed, {COMPANY_NAME} helps you explore and compare personal loan options based on your eligibility and credit profile.</p>
      <ol className="pl-process-grid">
        {steps.map((step, index) => (
          <li className="pl-process-step" key={step.title}>
            <article className="pl-process-card">
              <div className="pl-process-photo">
                <img src={step.photo} alt={step.alt} width="828" height={index === 2 || index === 3 ? 305 : 306} loading="lazy" decoding="async" />
                <span className="pl-process-number" aria-hidden="true">{index + 1}</span>
              </div>
              <div className="pl-process-copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
            {index < steps.length - 1 && <ArrowRight className="pl-process-arrow" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </section>
  )
}
