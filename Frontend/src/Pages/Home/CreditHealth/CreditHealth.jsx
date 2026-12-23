import './CreditHealth.css'

function Arrow() {
  return <span aria-hidden="true">?</span>
}

export default function CreditHealth() {
  return (
    <section id="credit-health" className="credit-section">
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
