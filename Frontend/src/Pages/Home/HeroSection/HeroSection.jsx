import { useEffect, useState } from 'react'
import { ArrowRight, Wallet, CreditCard, ChartNoAxesColumnIncreasing, Gauge, Zap, ShieldCheck, Layers3 } from 'lucide-react'
import loansHero from '../assets/hero.webp'
import investmentsHero from '../../../assets/images/home/investments-hero.png'
import creditScoreHero from '../../../assets/images/home/credit-score-hero.png'
import creditCardHero from '../../../assets/images/home/credit-card-hero.png'
import './HeroSection.css'

const slides = [
  { label: 'Loans', icon: Wallet, title: 'Find the Right Loan for Your', accent: 'Next Big Goal', description: 'Compare loan options for personal, business, home and other needs — all in one place.', image: loansHero, alt: 'Indian woman sitting at a laptop', link: '#products', action: 'Explore Loans' },
  { label: 'Credit Cards', icon: CreditCard, title: 'Discover Better', accent: 'Credit Cards', description: 'Explore cards, rewards and benefits that match your lifestyle.', image: creditCardHero, alt: 'Credit card and mobile payment', link: '#financial-products', action: 'Explore Cards' },
  { label: 'Investments', icon: ChartNoAxesColumnIncreasing, title: 'Plan Your Future with', accent: 'Investments', description: 'Explore investment options and plan for your financial future.', image: investmentsHero, alt: 'Financial analyst reviewing investment charts', link: '#financial-products', action: 'Explore Investments' },
  { label: 'Credit Score', icon: Gauge, title: 'Understand Your', accent: 'Credit Health', description: 'Understand your credit score and explore ways to build a stronger credit profile.', image: creditScoreHero, alt: 'Person checking their credit score on a phone', link: '#credit-health', action: 'Explore Credit Score' },
]

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [manual, setManual] = useState(false)
  const slide = slides[active]

  useEffect(() => {
    if (paused || manual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setActive(index => (index + 1) % slides.length), 6000)
    return () => clearTimeout(timer)
  }, [active, paused, manual])

  return (
    <section className="lh-hero" aria-label="Financial products" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}>
      <div className="lh-hero-banner">
        <div className="lh-hero-copy" key={slide.label}>
          <p className="lh-hero-kicker">LOANS MADE SIMPLE</p>
          <h1>{slide.title} <span>{slide.accent}</span></h1>
          <p className="lh-hero-description">{slide.description}</p>
          <div className="lh-hero-actions">
            <a className="lh-button" href={slide.link}>{slide.action}<ArrowRight size={18} aria-hidden="true" /></a>
            <a className="lh-button outline" href="#calculators">Check Eligibility</a>
          </div>
          <div className="lh-hero-features">
            <span><Zap aria-hidden="true" />Simple Process</span>
            <span><ShieldCheck aria-hidden="true" />Compare Options</span>
            <span><Layers3 aria-hidden="true" />Flexible Options</span>
          </div>
        </div>
        <div className={'lh-hero-photo' + (active === 0 ? ' lh-hero-original' : '')}>
          <img key={slide.image} src={slide.image} alt={slide.alt} fetchPriority={active === 0 ? 'high' : 'auto'} />
        </div>
      </div>
      <div className="container lh-hero-tabs" aria-label="Choose a financial product">
        {slides.map(({ label, icon: Icon }, index) => (
          <button key={label} type="button" className={active === index ? 'selected' : ''} aria-pressed={active === index} onClick={() => { setActive(index); setManual(true) }}>
            <Icon aria-hidden="true" /><span>{label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
