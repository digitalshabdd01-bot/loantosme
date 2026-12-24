import { ArrowRight } from 'lucide-react'
import applyImage from '../assets/apply.webp'
import './ApplyBanner.css'

export default function ApplyBanner() {
  return <section className="container lh-section lh-final-apply">
    <img src={applyImage} alt="" loading="lazy" />
    <div><h2>Ready to Take the Next Step?</h2><p>Explore loan options and move closer to your financial goals.</p></div>
    <a className="lh-button" href="#products">Apply Now <ArrowRight size={18} aria-hidden="true" /></a>
  </section>
}
