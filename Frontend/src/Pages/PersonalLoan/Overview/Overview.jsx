import { ArrowRight, BookOpen, Check, ShieldCheck } from 'lucide-react'
import overviewImage from '../assets/overview.webp'
import './Overview.css'

export default function Overview() {
  return (
    <section className="pl-overview" id="what-is-a-personal-loan" aria-labelledby="pl-overview-title">
      <div className="pl-overview-copy">
        <span className="pl-overview-kicker"><BookOpen size={16} aria-hidden="true" /> LOAN BASICS</span>
        <h2 className="pl-title" id="pl-overview-title">What is a Personal Loan?</h2>
        <p>A personal loan is generally an unsecured loan that can help meet expenses such as medical bills, travel, weddings, education or debt consolidation, without pledging an asset as collateral.</p>
        <p>Repayment is usually made through monthly instalments over an agreed tenure. Your lender determines the actual interest rate, fees and repayment terms.</p>
        <ul>
          <li><Check aria-hidden="true" /> Typically no collateral required</li>
          <li><Check aria-hidden="true" /> Repay over an agreed tenure</li>
          <li><Check aria-hidden="true" /> Use for a range of personal expenses</li>
        </ul>
        <a href="#personal-loan-calculator" className="pl-overview-link">Estimate your monthly EMI <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <figure className="pl-overview-media">
        <img src={overviewImage} alt="Financial planning with education, travel, medical and wedding symbols" loading="lazy" />
        <figcaption><span className="pl-overview-media-icon"><ShieldCheck size={22} aria-hidden="true" /></span><div><strong>Understand before you borrow</strong><span>Know your costs, repayment and loan terms.</span></div></figcaption>
      </figure>
    </section>
  )
}
