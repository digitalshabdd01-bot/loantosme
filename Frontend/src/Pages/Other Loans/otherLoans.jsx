import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Bike, CarFront, ChevronRight, Coins, Gem,
  GraduationCap, House, MapPinned,
} from 'lucide-react'
import './otherLoans.css'

const loanRoutes = [
  { title: 'Loan Against Property', description: 'Explore funding by using your property as security.', icon: House },
  { title: 'Loan Against Car', description: 'See loan options backed by a vehicle you own.', icon: CarFront },
  { title: 'Micro Loan', description: 'Consider smaller loans for short-term needs.', icon: Coins },
  { title: 'Two Wheeler Loan', description: 'Explore financing for a new two-wheeler.', icon: Bike },
  { title: 'Gold Loan', description: 'Find out how eligible gold can support your plans.', icon: Gem },
  { title: 'Education Loan', description: 'Explore ways to finance higher education.', icon: GraduationCap },
  { title: 'Car Loan', description: 'See financing options for a new or used car.', icon: CarFront },
]

function RouteTrack() {
  return <svg className="ol-route-track" viewBox="0 0 140 1050" preserveAspectRatio="none" aria-hidden="true">
    <path className="ol-route-path" pathLength="1" d="M70 0 C70 35 108 40 70 75 C32 110 32 115 70 150 C108 185 108 190 70 225 C32 260 32 265 70 300 C108 335 108 340 70 375 C32 410 32 415 70 450 C108 485 108 490 70 525 C32 560 32 565 70 600 C108 635 108 640 70 675 C32 710 32 715 70 750 C108 785 108 790 70 825 C32 860 32 865 70 900 C108 935 108 940 70 975 C32 1010 32 1015 70 1050" />
  </svg>
}

export default function OtherLoans() {
  const pageRef = useRef(null)

  useEffect(() => {
    document.title = 'Other Loans | Loan to SME'
    const page = pageRef.current
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    page.classList.add('ol-motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('ol-visible')
        observer.unobserve(target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

    page.querySelectorAll('.ol-reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <main className="other-loans" ref={pageRef}>
    <div className="ol-container">
      <nav className="ol-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight aria-hidden="true" />
        <Link to="/#products">Loans</Link><ChevronRight aria-hidden="true" />
        <span aria-current="page">Other Loans</span>
      </nav>

      <section className="ol-hero" aria-labelledby="ol-hero-title">
        <div className="ol-hero-copy">
          <div className="ol-eyebrow"><span>Seven loan routes</span><span className="ol-eyebrow-line" /></div>
          <h1 id="ol-hero-title">A route for every ambition</h1>
          <p>Choose from seven loan options designed to support your assets, vehicles, education and everyday goals.</p>
        </div>
        <span className="ol-hero-count" aria-hidden="true">07</span>
      </section>

      <section id="loan-routes" className="ol-options" aria-labelledby="ol-options-title">
        <h2 id="ol-options-title" className="ol-section-title">Explore your options</h2>
        <div className="ol-route-map ol-reveal">
          <RouteTrack />
          <ol className="ol-route-list">
            {loanRoutes.map(({ title, description, icon: Icon }, index) =>
              <li className={`ol-route-item ${index % 2 === 0 ? 'ol-left' : 'ol-right'} ol-reveal`} key={title}>
                <div className="ol-route-content">
                  <Icon className="ol-route-icon" aria-hidden="true" />
                  <div className="ol-route-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <ArrowRight className="ol-route-arrow" aria-hidden="true" />
                </div>
                <span className="ol-route-stop" aria-label={`Option ${index + 1}`}>{String(index + 1).padStart(2, '0')}</span>
              </li>
            )}
          </ol>
        </div>
      </section>

      <section className="ol-guidance ol-reveal" aria-labelledby="ol-guidance-title">
        <MapPinned className="ol-guidance-icon" aria-hidden="true" />
        <div>
          <h2 id="ol-guidance-title">Not sure which route is yours?</h2>
          <p>Explore your options and find the loan that fits your needs.</p>
        </div>
        <button className="ol-guidance-button" type="button" disabled title="Guidance requests are coming soon">Get guidance <ArrowRight size={19} aria-hidden="true" /></button>
      </section>
    </div>
  </main>
}
