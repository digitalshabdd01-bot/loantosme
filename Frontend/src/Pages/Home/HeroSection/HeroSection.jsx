import './HeroSection.css'
import { useEffect, useState } from 'react'
import loanArt from '../../../assets/images/home/loans.svg'
import cardsArt from '../../../assets/images/home/cards.svg'
import investmentArt from '../../../assets/images/home/investments.svg'
import scoreArt from '../../../assets/images/home/score.svg'
import loansHero from '../../../assets/images/home/loans-hero.png'
import investmentsHero from '../../../assets/images/home/investments-hero.png'
import creditScoreHero from '../../../assets/images/home/credit-score-hero.png'
import creditCardHero from '../../../assets/images/home/credit-card-hero.png'

// Each slide keeps its text, photograph and category together.
const heroSlides = [
  { title: 'Loans', description: 'Find financing options for your business, home and personal goals.', icon: loanArt, color: '#087645', background: '#edf5eb', image: loansHero, alt: 'Family meeting with a financial advisor about loans', href: '#products' },
  { title: 'Credit Cards', description: 'Get cards with exciting rewards, cashback and benefits that match your lifestyle.', icon: cardsArt, color: '#244e9b', background: '#edf3fc', image: creditCardHero, alt: 'Credit card and successful mobile payment', href: '#products' },
  { title: 'Investments', description: 'Explore investment options and plan for your financial future.', icon: investmentArt, color: '#925508', background: '#fff4e3', image: investmentsHero, alt: 'Financial analyst reviewing investment charts', href: '#products' },
  { title: 'Credit Score', description: 'Understand your credit health and discover ways to build a stronger credit profile.', icon: scoreArt, color: '#6944a3', background: '#f3effa', image: creditScoreHero, alt: 'Person checking a credit score on a smartphone', href: '#credit-health' },
]

function HeroIcon({ index }) {
  const paths = [
    <><ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v9c0 4 12 4 12 0V7M3 11c0 4 12 4 12 0M15 4c6-2 10 0 10 3v10c0 3-5 4-10 3M15 8c5 2 10 1 10-1M15 12c5 2 10 1 10-1"/></>,
    <><rect x="2" y="5" width="24" height="18" rx="3"/><path d="M2 11h24M6 18h6"/></>,
    <><path d="M3 24h23M6 21v-5M12 21v-8M18 21V9M24 21V5M3 13 12 9 24 2M18 2h6v6"/></>,
    <><path d="M3 22a12 12 0 1 1 22 0M14 4v4M5 9l3 3M23 9l-3 3M14 19l6-7"/><circle cx="14" cy="19" r="2"/></>,
  ]
  return <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[index]}</svg>
}
function Arrow() {return <span aria-hidden="true">→</span>}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = heroSlides[activeSlide]

  // Automatically advance to the next slide every four seconds.
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSlide((index) => (index + 1) % heroSlides.length)
    }, 4000)
    return () => clearTimeout(timer)
  }, [activeSlide])
  return (
    <section className="container finance-hero" aria-label="Financial products">
      <div className="finance-banner" >
        <div className="finance-copy" key={slide.title}>
          <p className="finance-eyebrow">YOUR FINANCIAL PARTNER</p>
          <h1>Discover Better<br /><span>{slide.title}.</span></h1>
          <p className="finance-description">{slide.description}</p>
          <a className="button green" href={slide.href}>Apply <Arrow /></a>
        </div>
        <div className="finance-photo">
          <img key={slide.image} src={slide.image} alt={slide.alt} />
        </div>
      </div>
      <div className="finance-navigation">
        <button type="button" className="finance-arrow" aria-label="Previous slide"
          onClick={() => setActiveSlide((activeSlide + heroSlides.length - 1) % heroSlides.length)}>‹</button>
        <div className="finance-categories">
          {heroSlides.map((item, index) => (
            <button type="button" key={item.title} aria-pressed={activeSlide === index}
              className={'finance-category' + (activeSlide === index ? ' selected' : '')}
              onClick={() => setActiveSlide(index)}>
              <HeroIcon index={index} />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
        <button type="button" className="finance-arrow" aria-label="Next slide"
          onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}>›</button>
      </div>
      <div className="finance-progress">
        <span className="finance-count">0{activeSlide + 1} / 04</span>
        {heroSlides.map((item, index) => (
          <button type="button" key={item.title} aria-label={'Show ' + item.title}
            aria-pressed={activeSlide === index} className={activeSlide === index ? 'current' : ''}
            onClick={() => setActiveSlide(index)} />
        ))}
      </div>
    </section>
  )
}
