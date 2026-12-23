import { ArrowRight } from 'lucide-react'
import applyImage from '../assets/apply.webp'
import './ApplyBanner.css'

export default function ApplyBanner() {
  return (
    <section className="pl-apply-banner">
      <img src={applyImage} alt="Application checklist and coins" loading="lazy" />
      <div className="pl-apply-copy">
        <h2>Ready to Apply for a Personal Loan?</h2>
        <p>Explore your loan options online.</p>
      </div>
      <button className="pl-button" type="button" disabled title="Application form coming soon">Apply Now <ArrowRight size={18} /></button>
    </section>
  )
}
