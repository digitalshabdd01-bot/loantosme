import { Check, ChartNoAxesColumnIncreasing, IndianRupee } from 'lucide-react'
import promoImage from '../assets/promo.webp'
import './PromotionalBanner.css'

export default function PromotionalBanner() {
  return <section className="container lh-section lh-promo">
    <div className="lh-promo-photo"><img src={promoImage} alt="Couple discussing financial options on a laptop" loading="lazy" /></div>
    <div className="lh-promo-copy">
      <h2>Multiple Loan Options,<br /><span>One Platform</span></h2>
      <ul>
        <li><Check aria-hidden="true" />Explore loan options from financial institutions</li>
        <li><Check aria-hidden="true" />Compare terms, interest rates and charges</li>
        <li><Check aria-hidden="true" />Find options for personal and business goals</li>
      </ul>
    </div>
    <div className="lh-promo-art" aria-hidden="true"><ChartNoAxesColumnIncreasing /><IndianRupee /></div>
  </section>
}
