import { Check } from 'lucide-react'
import overviewImage from '../assets/overview.webp'
import './Overview.css'

export default function Overview() {
  return (
    <section className="pl-overview">
      <div>
        <h2 className="pl-title">Overview</h2>
        <p>A personal loan is an unsecured loan that helps you meet your immediate financial needs such as medical expenses, travel, wedding, education or debt consolidation — without offering collateral.</p>
        <ul>
          <li><Check aria-hidden="true" /> Quick access to funds</li>
          <li><Check aria-hidden="true" /> Simple and digital application</li>
          <li><Check aria-hidden="true" /> Flexible repayment options</li>
        </ul>
      </div>
      <img src={overviewImage} alt="Wooden blocks with education, travel, medical and wedding symbols, and stacks of coins" loading="lazy" />
    </section>
  )
}
