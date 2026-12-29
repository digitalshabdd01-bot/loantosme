import { COMPANY_NAME } from '../../../config/company.js'
import './AppPromotion.css'

const features = [
  {
    label: <>Track your<br />credit health</>,
    icon: <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 47a23 23 0 1 1 46 0" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/><path d="M32 24v-5M16 32l-4-4M48 32l4-4M13 46H8M56 46h-5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><path d="m32 45 12-17" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><circle cx="32" cy="45" r="5" fill="currentColor"/></svg>,
  },
  {
    label: <>Explore &amp; compare<br />financial products</>,
    icon: <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 58 20 32 34 6 20 32 6Zm-22 29 22 12 22-12-10-6-12 7-12-7-10 6Zm0 13 22 12 22-12-10-6-12 7-12-7-10 6Z" fill="currentColor"/></svg>,
  },
  {
    label: <>Apply on the go<br />with a simple flow</>,
    icon: <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M29 3h20L35 28h16L19 61l7-27H12L29 3Z" fill="currentColor"/></svg>,
  },
]

function PlayIcon() {
  return <svg viewBox="0 0 48 52" aria-hidden="true"><path d="M4 3v46l24-23L4 3Z" fill="#12c77b"/><path d="m4 3 31 18-7 5L4 3Z" fill="#26a8ff"/><path d="m4 49 31-18-7-5L4 49Z" fill="#ff4e65"/><path d="m28 26 7-5 9 5-9 5-7-5Z" fill="#ffc82f"/></svg>
}

function AppleIcon() {
  return <svg viewBox="0 0 52 62" aria-hidden="true"><path fill="currentColor" d="M36 14c-5 0-7 3-11 3s-6-3-11-3C5 14 0 23 1 34c1 10 7 24 15 25 4 0 6-2 10-2s6 2 10 2c7-1 13-13 15-22-7-3-11-8-11-15 0-3 1-5 3-7-2-1-4-1-7-1ZM32 3c-6 2-10 7-10 13 6 0 11-4 13-9 1-2 1-4 1-6-1 0-2 1-4 2Z"/></svg>
}

export default function AppPromotion() {
  return (
    <section id="app" className="app-section container" aria-labelledby="app-title">
      <div className="app-visual" aria-label={`${COMPANY_NAME} app preview`}>
        <div className="app-orb" />
        <div className="app-phone">
          <div className="app-screen">
            <div className="app-notch" />
            <div className="phone-brand">
              <span className="phone-logo"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 8c0-3 2-5 5-5h22c3 0 5 2 5 5v22c0 3-2 5-5 5H9c-3 0-5-2-5-5V8Z" fill="#0aaa55"/><path d="M11 29 25 9l-2 12 8-4-15 13 3-11-8 10Z" fill="#fff"/></svg></span>
              <strong>{COMPANY_NAME}</strong>
            </div>
            <div className="phone-menu">
              <div><span className="phone-gauge">?</span>Check Credit Score</div>
              <div><span className="phone-loan">?</span>Explore Loans</div>
              <div><span className="phone-card">?</span>Credit Cards</div>
              <div><span className="phone-invest">?</span>Investments</div>
            </div>
          </div>
        </div>
      </div>

      <div className="app-content">
        <p className="app-kicker">{COMPANY_NAME} App</p>
        <h2 id="app-title">Your financial companion,<br /><span>anytime, anywhere</span></h2>
        <div className="app-features">
          {features.map((feature) => <div className="app-feature" key={String(feature.label.props.children[0])}>{feature.icon}<span>{feature.label}</span></div>)}
        </div>
        <div className="store-buttons" aria-label="Available app stores">
          <div className="store-badge"><PlayIcon /><span><small>GET IT ON</small><strong>Google Play</strong></span></div>
          <div className="store-badge"><AppleIcon /><span><small>Download on the</small><strong>App Store</strong></span></div>
        </div>
      </div>
    </section>
  )
}
