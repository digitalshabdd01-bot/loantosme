import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import './Partners.css'
import logo0 from './logos/utib.svg'
import logo1 from './logos/transunion-cibil.svg'
import logo2 from './logos/crif-highmark.svg'
import logo3 from './logos/fibe.svg'
import logo4 from './logos/equifax-india.svg'
import logo5 from './logos/experian-india.svg'
import logo6 from './logos/federal-bank.svg'
import logo7 from './logos/hdb-financial-services.svg'
import logo8 from './logos/hdfc.svg'
import logo9 from './logos/icic.svg'
import logo10 from './logos/idfb.svg'
import logo11 from './logos/indb.svg'
import logo12 from './logos/kkbk.svg'
import logo13 from './logos/kreditbee.svg'
import logo14 from './logos/lt-finance.svg'
import logo15 from './logos/moneyview.svg'
import logo16 from './logos/state-bank-of-india.svg'
import logo17 from './logos/tata-capital.svg'
import logo18 from './logos/rbl-bank.svg'
import logo19 from './logos/yes-bank.svg'
import logo20 from './logos/piramal-finance.svg'
import logo21 from './logos/poonawalla-fincorp.svg'
import logo22 from './logos/au-small-finance-bank.svg'
import logo23 from './logos/hsbc-india.svg'
import logo24 from './logos/shriram-finance.svg'

const institutions = [
  { name: "American Express" },
  { name: "Axis Bank", logo: logo0 },
  { name: "TransUnion CIBIL", logo: logo1 },
  { name: "Credit Saison India" },
  { name: "CRIF High Mark", logo: logo2 },
  { name: "DMI Finance" },
  { name: "EarlySalary (Fibe)", logo: logo3 },
  { name: "Equifax", logo: logo4 },
  { name: "Experian", logo: logo5 },
  { name: "Federal Bank", logo: logo6 },
  { name: "FlexiLoans" },
  { name: "SMFG India Credit" },
  { name: "HDB Financial Services", logo: logo7 },
  { name: "HDFC Bank", logo: logo8 },
  { name: "Home First Finance" },
  { name: "ICICI Bank", logo: logo9 },
  { name: "IDFC FIRST Bank", logo: logo10 },
  { name: "Indifi" },
  { name: "IndusInd Bank", logo: logo11 },
  { name: "Kotak Mahindra Bank", logo: logo12 },
  { name: "KreditBee", logo: logo13 },
  { name: "L&T Finance", logo: logo14 },
  { name: "Lendingkart" },
  { name: "Moneyview", logo: logo15 },
  { name: "NeoGrowth" },
  { name: "State Bank of India", logo: logo16 },
  { name: "SBI Card" },
  { name: "Tata Capital", logo: logo17 },
  { name: "RBL Bank", logo: logo18 },
  { name: "UGRO Capital" },
  { name: "YES Bank", logo: logo19 },
  { name: "SBM Bank" },
  { name: "Piramal Finance", logo: logo20 },
  { name: "Hero FinCorp" },
  { name: "Poonawalla Fincorp", logo: logo21 },
  { name: "Prefr" },
  { name: "AU Small Finance Bank", logo: logo22 },
  { name: "HSBC", logo: logo23 },
  { name: "Protium" },
  { name: "Easy Home Finance" },
  { name: "Bajaj Housing Finance" },
  { name: "Shriram Finance", logo: logo24 },
]

const featured = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank']

const sliderInstitutions = [
  ...featured.map(name => institutions.find(item => item.name === name)).filter(Boolean),
  ...institutions.filter(item => !featured.includes(item.name)),
]

function MobilePartnerSlider({ expanded, paused }) {
  const viewportRef = useRef(null)
  const groupRef = useRef(null)
  const manualUntil = useRef(0)
  const touching = useRef(false)

  useEffect(() => {
    if (expanded || paused) return
    const viewport = viewportRef.current
    const group = groupRef.current
    const phone = window.matchMedia('(max-width: 600px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = 0
    let position = viewport.scrollLeft
    let written = position
    let visible = true
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }) : null
    observer?.observe(viewport)

    function tick(now) {
      const elapsed = previous ? Math.min(now - previous, 50) : 0
      previous = now
      const actual = viewport.scrollLeft
      const period = group.offsetWidth
      // Preserve manual swipes, keyboard scrolling and inertial scrolling.
      if (Math.abs(actual - written) > 1) {
        position = actual
        written = actual
        manualUntil.current = now + 1600
      }
      if (phone.matches && !reduced.matches && visible && !document.hidden && period > 0 && !touching.current && now >= manualUntil.current && !viewport.matches(':focus-within')) {
        position = (position + elapsed * 0.028) % period
        viewport.scrollLeft = position
        written = viewport.scrollLeft
      } else {
        position = actual
        written = actual
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); observer?.disconnect() }
  }, [expanded, paused])

  function endInteraction() {
    touching.current = false
    manualUntil.current = performance.now() + 1800
  }

  return (
    <div className={'partner-slider' + (expanded ? ' partner-slider-hidden' : '')}
      ref={viewportRef} tabIndex={expanded ? -1 : 0} role="region"
      aria-label="Financial institutions, swipe to browse"
      onPointerDown={() => { touching.current = true }}
      onPointerUp={endInteraction} onPointerCancel={endInteraction}
      onPointerLeave={endInteraction}
      onWheel={() => { manualUntil.current = performance.now() + 1800 }}>
      <div className="partner-slider-track">
        {[0, 1].map(copy => (
          <div key={copy} ref={copy === 0 ? groupRef : undefined} className="partner-slider-group" aria-hidden={copy === 1 ? true : undefined}>
            {sliderInstitutions.map(({ name, logo }) => (
              <div className="partner-logo-card" key={name}>
                {logo ? <img src={logo} alt={name} decoding="async" draggable={false} /> : <span className="partner-logo-name">{name}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Partners() {
  const [expanded, setExpanded] = useState(false)
  const [paused, setPaused] = useState(false)
  return (
    <section id="partners" className="partners-section">
      <div className="container partners-inner">
        <p className="partners-kicker">Financial Institutions</p>
        <div className="mobile-institutions-heading">
          <h2>Explore Leading Financial Institutions</h2>
          <div className="partner-mobile-controls">
            {!expanded && <button className="partner-slider-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume logo animation' : 'Pause logo animation'} title={paused ? 'Resume animation' : 'Pause animation'}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}
          <button className="mobile-view-institutions" type="button" aria-expanded={expanded} aria-controls="institution-grid" onClick={() => setExpanded(value => !value)}>{expanded ? 'Show Less' : 'View All'} <ArrowRight size={15} aria-hidden="true" /></button>
          </div>
        </div>
        <MobilePartnerSlider expanded={expanded} paused={paused} />
        <div id="institution-grid" className={'partner-logos' + (expanded ? ' mobile-expanded' : '')}>
          {institutions.map(({ name, logo }) => (
            <div className={'partner-logo-card' + (featured.includes(name) ? ' mobile-featured mobile-featured-' + featured.indexOf(name) : '')} key={name}>
              {logo ? <img src={logo} alt={name} loading="lazy" decoding="async" /> : <span className="partner-logo-name">{name}</span>}
            </div>
          ))}
        </div>
        <p className="partners-note">Brand names and logos are shown for identification only. Their inclusion does not imply a partnership or endorsement.</p>
      </div>
    </section>
  )
}
