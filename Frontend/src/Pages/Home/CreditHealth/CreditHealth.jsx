import { ArrowRight } from 'lucide-react'
import './CreditHealth.css'

function Arrow() {
  return <span aria-hidden="true">?</span>
}

export default function CreditHealth() {
  return (
    <section id="credit-health" className="credit-section">
      <div className="container mobile-credit-card">
        <div className="mobile-credit-gauge" aria-label="Illustrative credit score 782 out of 900">
          <svg viewBox="0 0 120 76" aria-hidden="true">
            <path d="M10 61 A50 50 0 0 1 110 61" fill="none" stroke="#d8e8dc" strokeWidth="10" strokeLinecap="round" />
            <path d="M10 61 A50 50 0 0 1 110 61" pathLength="100" fill="none" stroke="#087645" strokeWidth="10" strokeLinecap="round" strokeDasharray="80.33 100" />
            <text x="60" y="53" textAnchor="middle" fontSize="26" fontWeight="700" fill="#101c30">782</text>
          </svg>
          <span>Example score</span>
        </div>
        <div className="mobile-credit-copy"><h2>Know Your Credit Health</h2><p>Explore your credit score and ways to build a stronger credit profile.</p><a href="#score-panel">Learn more <ArrowRight size={15} aria-hidden="true" /></a></div>
      </div>
      <div className="container credit-layout">
        <div className="credit-copy">
          <p className="eyebrow">Credit Health</p>
          <h2 className="serif">Know Your<br />Credit Health</h2>
          <hr />
          <a href="#score-panel" className="button coral">Check My Credit Score <Arrow /></a>
        </div>
        <div id="score-panel" className="score-panel">
          <div className="score-current">
            <div className="panel-title">
              Your Credit Score
              <span className="score-info" title="Illustrative credit score" aria-label="Illustrative credit score">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <circle cx="20" cy="11" r="2" fill="currentColor" />
                  <path d="M20 18v12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </div>
            <div className="score-number">782 <span>Good</span></div>
            <div className="score-meter" role="meter" aria-label="Credit score" aria-valuemin="300" aria-valuemax="900" aria-valuenow="782">
              <i aria-hidden="true" />
            </div>
            <div className="meter-labels" aria-hidden="true">
              <span>300</span><span>600</span><span>750</span><span>900</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
