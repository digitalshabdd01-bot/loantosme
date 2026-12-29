import { COMPANY_NAME } from '../../../config/company.js'
import { Rocket, Percent, Coins, ShieldCheck } from 'lucide-react'
import './WhyChoose.css'

const features = [
  { icon: Rocket, title: 'Simple Application' },
  { icon: Percent, title: 'Compare Interest Rates' },
  { icon: Coins, title: 'Flexible Repayment Options' },
  { icon: ShieldCheck, title: 'Informed Loan Decisions' },
]

export default function WhyChoose() {
  return <section className="container lh-section lh-why">
    <div className="lh-why-copy">
      <h2>Why Choose <span className="lh-accent">{COMPANY_NAME}?</span></h2>
      <p>Explore and compare financial products in one place, with a simple approach to choosing a loan.</p>
    </div>
    {features.map(({ icon: Icon, title }) => <div className="lh-feature" key={title}>
      <span className="lh-feature-icon"><Icon aria-hidden="true" /></span>
      <strong>{title}</strong>
    </div>)}
  </section>
}
