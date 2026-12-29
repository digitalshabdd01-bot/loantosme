import { ArrowRight, Globe, Gauge, ClipboardList, ShieldCheck, Gift, Wallet, House, BriefcaseBusiness, Layers3, Calculator, ChartNoAxesColumnIncreasing, CreditCard, Smartphone } from 'lucide-react'
import { COMPANY_NAME } from '../../../config/company.js'
import websiteQr from './website-qr.svg'
import './AppPromotion.css'

const features = [
  { icon: Gauge, title: 'Understand Your Credit Score', description: 'Explore credit health information and ways to improve your credit profile.', tone: 'score' },
  { icon: ClipboardList, title: 'Explore Loan Offers', description: 'Discover loan options, including pre-approved offers if available from lenders.', tone: 'offer' },
  { icon: ShieldCheck, title: 'Understand Your Loan Eligibility', description: 'Use our calculators to estimate repayment and eligibility before applying.', tone: 'approval' },
  { icon: Gift, title: 'Rewards & Cashback', description: 'Reward and cashback offers are not currently available on this website.', tone: 'rewards' },
]

const loanTypes = [
  { icon: Wallet, label: 'Personal Loan' },
  { icon: BriefcaseBusiness, label: 'Business Loan' },
  { icon: House, label: 'Home Loan' },
  { icon: Layers3, label: 'Other Loans' },
]

function CashArtwork() {
  return <svg className="wp-cash" viewBox="0 0 240 130" aria-hidden="true">
    <defs>
      <linearGradient id="wp-cash-top" x2="1" y2="1"><stop stopColor="#d4f4ab"/><stop offset="1" stopColor="#48b577"/></linearGradient>
      <radialGradient id="wp-cash-glow"><stop stopColor="#57ec8b" stopOpacity=".65"/><stop offset="1" stopColor="#57ec8b" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="120" cy="100" rx="117" ry="28" fill="url(#wp-cash-glow)"/>
    <ellipse cx="120" cy="105" rx="100" ry="17" fill="none" stroke="#70d995" strokeWidth="2" opacity=".65"/>
    {[[20,65],[82,78],[138,60],[62,35],[116,25]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}>
      <path d="M0 14 57 0 93 14 36 29Z" fill="url(#wp-cash-top)"/>
      <path d="M0 14 36 29v19L0 33Z" fill="#297f4b"/>
      <path d="M36 29 93 14v19L36 48Z" fill="#195d3a"/>
      <path d="M0 20 36 35 93 20M0 26 36 41 93 26" fill="none" stroke="#9bd5a8" strokeWidth="1.2"/>
      <path d="m24 8 15-4 36 14-15 4-36-14Z" fill="#f4f7d7"/>
      <path d="m60 22 15-4v19l-15 4Z" fill="#d9e6bd"/>
      <ellipse cx="53" cy="13" rx="10" ry="5" fill="#258b56"/>
      <text x="53" y="16" textAnchor="middle" fontSize="8" fill="#fff">₹</text>
    </g>)}
    <ellipse cx="202" cy="99" rx="14" ry="7" fill="#f0ad31"/>
    <ellipse cx="202" cy="96" rx="14" ry="7" fill="#ffda69"/>
    <ellipse cx="27" cy="99" rx="10" ry="6" fill="#ffcf58"/>
  </svg>
}

function PhoneFrame({ type, children }) {
  return <div className={'wp-phone wp-phone-' + type}>
    <div className="wp-phone-screen">
      <div className="wp-status"><span>9:41</span><i/><span>••• ▰</span></div>
      <div className="wp-phone-brand"><span className="wp-brand-mark">L</span><b>{COMPANY_NAME}</b></div>
      {children}
    </div>
  </div>
}

function PhonePreview() {
  return <figure className="wp-visual" aria-label="Illustrative mobile website previews">
    <div className="wp-devices" aria-hidden="true">
      <PhoneFrame type="left">
        <div className="wp-phone-copy">
          <span className="wp-mini-kicker">Credit Health</span>
          <div className="wp-score-card">
            <span>Example credit score</span>
            <div className="wp-score-dial"><svg viewBox="0 0 120 68"><path d="M10 59A50 50 0 0 1 110 59" fill="none" stroke="#e7eee9" strokeWidth="11" strokeLinecap="round"/><path d="M10 59A50 50 0 0 1 110 59" fill="none" stroke="#1ba75d" strokeWidth="11" strokeLinecap="round" pathLength="100" strokeDasharray="80 100"/></svg><b>782</b></div>
            <small>Illustrative score</small>
          </div>
          <strong>Explore your options</strong>
          <div className="wp-side-menu">{[Wallet, CreditCard, ChartNoAxesColumnIncreasing].map((Icon,i)=><div key={i}><Icon/><span>{['Loans','Credit Cards','Investments'][i]}</span></div>)}</div>
        </div>
      </PhoneFrame>
      <PhoneFrame type="right">
        <div className="wp-phone-copy">
          <span className="wp-mini-kicker">Smart Calculators</span>
          <div className="wp-mini-summary"><Calculator/><b>Loan EMI</b><small>Illustrative estimate</small><strong>₹16,134</strong></div>
          <div className="wp-mini-summary"><span>Loan Amount</span><b>₹5,00,000</b><div className="wp-mini-slider"/></div>
          <div className="wp-mini-summary"><span>Interest Rate</span><b>10%</b><div className="wp-mini-slider"/></div>
          <div className="wp-mini-summary"><span>Tenure</span><b>3 Years</b><div className="wp-mini-slider"/></div>
        </div>
      </PhoneFrame>
      <PhoneFrame type="center">
        <div className="wp-phone-hero">
          <span>LOANS MADE SIMPLE</span>
          <h3>Find the Right Loan<br/>for Your <em>Next Big Goal</em></h3>
          <CashArtwork/>
          <div className="wp-phone-cta">Explore Loans <ArrowRight/></div>
        </div>
        <div className="wp-phone-products">
          <strong>Explore Loan Solutions</strong>
          <div>{loanTypes.map(({icon:Icon,label})=><span key={label}><Icon/><small>{label}</small></span>)}</div>
          <strong>Quick Calculators</strong>
          <div>{[Calculator,ClipboardList,ChartNoAxesColumnIncreasing,Wallet].map((Icon,i)=><span key={i}><Icon/><small>{['EMI','Eligibility','SIP','FD'][i]}</small></span>)}</div>
        </div>
        <div className="wp-phone-bottom"><House/><Layers3/><Calculator/><Smartphone/></div>
      </PhoneFrame>
    </div>
    <figcaption>Illustrative mobile website previews</figcaption>
  </figure>
}

export default function AppPromotion() {
  return (
    <section id="app" className="app-section website-promotion container" aria-labelledby="app-title">
      <PhonePreview/>
      <div className="wp-content">
        <h2 id="app-title">Get the <span>{COMPANY_NAME}</span> Experience</h2>
        <div className="wp-features">
          {features.map(({icon:Icon,title,description,tone})=><div className="wp-feature" key={title}>
            <span className={'wp-feature-icon wp-tone-' + tone}><Icon aria-hidden="true"/></span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </div>)}
        </div>
        <div className="wp-actions">
          <div className="wp-qr">
            <img src={websiteQr} alt="QR code to open loantosme.onrender.com" width="152" height="152" loading="lazy"/>
            <small>Scan to visit website</small>
          </div>
          <span className="wp-or" aria-hidden="true">OR</span>
          <div className="wp-links">
            <a className="wp-button wp-primary" href="#top"><Globe aria-hidden="true"/>Visit Website<ArrowRight aria-hidden="true"/></a>
            <a className="wp-button wp-outline" href="#products"><Layers3 aria-hidden="true"/>Explore Loans<ArrowRight aria-hidden="true"/></a>
          </div>
        </div>
      </div>
    </section>
  )
}
