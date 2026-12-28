import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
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

export default function Partners() {
  const [expanded, setExpanded] = useState(false)
  return (
    <section id="partners" className="partners-section">
      <div className="container partners-inner">
        <p className="partners-kicker">Financial Institutions</p>
        <div className="mobile-institutions-heading">
          <h2>Explore Leading Financial Institutions</h2>
          <button className="mobile-view-institutions" type="button" aria-expanded={expanded} aria-controls="institution-grid" onClick={() => setExpanded(value => !value)}>{expanded ? 'Show Less' : 'View All'} <ArrowRight size={15} aria-hidden="true" /></button>
        </div>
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
