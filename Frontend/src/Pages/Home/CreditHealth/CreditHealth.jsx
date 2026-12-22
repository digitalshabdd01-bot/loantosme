import './CreditHealth.css'
import { useState } from 'react'

function Arrow() {return <span aria-hidden="true">→</span>}

export default function CreditHealth() {
  const [period, setPeriod] = useState('3M')
  return (
    <section id="credit-health" className="credit-section">
      <div className="container credit-layout">
        <div className="credit-copy">
          <p className="eyebrow">Credit Health</p>
          <h2 className="serif">Know Your<br />Credit Health</h2>
          <hr/>
          <a href="#score-panel" className="button coral">Check My Credit Score <Arrow />
          </a>
        </div>
        <div id="score-panel" className="score-panel">
          <div className="score-current">
            <div className="panel-title">Your Credit Score <span title="Illustrative score">ⓘ</span>
            </div>
            <div className="score-number">782 <span>Good</span>
            </div>
            <div className="score-meter">
              <i/>
            </div>
            <div className="meter-labels">
              <span>300</span>
              <span>600</span>
              <span>750</span>
              <span>900</span>
            </div>
            <p className="updated">▢ &nbsp;Updated on 12 Jan, 2025</p>
          </div>
          <div className="score-trend">
            <div className="trend-top">
              <b>Your Score Trend</b>
              <div className="periods">{['3M','6M','1Y'].map(p=>
                <button className={period===p?'active':''} key={p} onClick={()=>setPeriod(p)}>{p}</button>)}</div>
            </div>
            <div className="chart">
              <div className="chart-labels">
                <span>800</span>
                <span>760</span>
                <span>720</span>
                <span>680</span>
              </div>
              <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-label={period+' score trend'} role="img">
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="#4fca88" stopOpacity=".3"/>
                    <stop offset="1" stopColor="#4fca88" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M5 96 C48 92 57 68 94 71 S152 76 185 64 S238 48 290 40 L290 118 L5 118Z" fill="url(#chartFill)"/>
                <path d="M5 96 C48 92 57 68 94 71 S152 76 185 64 S238 48 290 40" fill="none" stroke="#00834a" strokeWidth="3"/>{[[5,96],[94,71],[185,64],[290,40]].map(([x,y])=>
                <circle key={x} cx={x} cy={y} r="5" fill="#00834a"/>)}</svg>
              <div className="month-labels">
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
                <span>Jan</span>
              </div>
              <span className="chart-score">782</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
