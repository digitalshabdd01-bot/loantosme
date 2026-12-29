import { COMPANY_NAME, brandedSvg } from '../../../config/company.js'
import './CreditHome.css'
import {
  ArrowRight,
  CalendarDays,
  Check,
  Coins,
  FileText,
  SlidersHorizontal,
  Smartphone,
  UserRound,
} from 'lucide-react'
import appPhoneTemplate from '../../../assets/images/home/app-phone.svg?raw'
import Testimonials from '../Testimonials/Testimonials'

const calculators = [
  { title: 'Loan EMI', icon: FileText },
  { title: 'Loan Eligibility', icon: UserRound },
  { title: 'SIP', icon: Coins },
  { title: 'FD', icon: CalendarDays },
]

const steps = [
  { title: 'Share Details', icon: FileText },
  { title: 'Compare Options', icon: SlidersHorizontal },
  { title: 'Apply Online', icon: Check },
]

export default function CreditHome() {
  return (
    <main className="credit-home" id="top">
      <section className="credit-hero container">
        <div className="credit-hero-copy">
          <p className="credit-kicker">CREDIT HEALTH <span /></p>
          <h1>Check &amp; Improve<br />Your Credit Score</h1>
          <p className="credit-lead">Track your credit score, compare options and apply online.</p>
          <a className="credit-primary-button" href="#credit-score">
            Check My Score <ArrowRight size={24} />
          </a>
        </div>
        <div className="score-dashboard" id="credit-score">
          <div className="score-summary">
            <h2>Credit Score</h2>
            <div className="score-number-row"><strong>782</strong><span>Good</span></div>
            <div className="score-meter"><i /></div>
            <div className="score-scale"><span>300</span><span>600</span><span>750</span><span>900</span></div>
          </div>
          <div className="score-trend">
            <div className="trend-title"><h2>Score Trend</h2><div><b>3M</b><span>6M</span><span>1Y</span></div></div>
            <svg viewBox="0 0 420 150" role="img" aria-label="Credit score trend rising from October to January">
              <defs><linearGradient id="scoreFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b8f1c9" stopOpacity=".9" /><stop offset="1" stopColor="#b8f1c9" stopOpacity=".12" /></linearGradient></defs>
              <path d="M28 108 L145 80 L260 68 L390 35 L390 130 L28 130 Z" fill="url(#scoreFill)" />
              <path d="M28 108 L145 80 L260 68 L390 35" fill="none" stroke="#078631" strokeWidth="4" />
              {[['28','108'], ['145','80'], ['260','68'], ['390','35']].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="7" fill="#fff" stroke="#078631" strokeWidth="4" />)}
              <path d="M28 130H390" stroke="#e5ebe7" strokeWidth="1" />
            </svg>
            <div className="trend-months"><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span></div>
          </div>
        </div>
      </section>

      <section className="how-it-works container">
        <h2 className="green-section-title"><span />How It Works<span /></h2>
        <div className="steps-row">
          {steps.map(({ title, icon: Icon }, index) => (
            <div className="step-item" key={title}>
              <div className="step-icon"><Icon size={42} strokeWidth={2.2} /></div>
              <strong>{index + 1}. {title}</strong>
              {index < steps.length - 1 && <ArrowRight className="step-arrow" size={38} />}
            </div>
          ))}
        </div>
      </section>

      <section className="calculator-section container" id="calculators">
        <h2 className="left-section-title">Calculators <span /></h2>
        <div className="calculator-grid">
          {calculators.map(({ title, icon: Icon }) => (
            <a href="#calculators" className="calculator-card" key={title}>
              <Icon size={48} strokeWidth={2.2} />
              <strong>{title}</strong>
              <span className="calculator-arrow"><ArrowRight size={26} /></span>
            </a>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="app-banner container">
        <div className="app-banner-phone"><img src={brandedSvg(appPhoneTemplate)} alt={`${COMPANY_NAME} app preview`} /></div>
        <div className="app-banner-copy"><h2>Get Our App</h2><p>Manage your credit, anytime.</p></div>
        <div className="app-buttons"><a href="#app"><Smartphone size={20} /> App Store</a><a href="#app"><Smartphone size={20} /> Google Play</a></div>
      </section>
    </main>
  )
}
