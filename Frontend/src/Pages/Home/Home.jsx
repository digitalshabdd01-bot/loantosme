import { useState } from 'react'
import './Home.css'
import heroArt from '../../assets/images/home/hero-dashboard.svg'
import loanArt from '../../assets/images/home/loans.svg'
import cardsArt from '../../assets/images/home/cards.svg'
import investmentArt from '../../assets/images/home/investments.svg'
import scoreArt from '../../assets/images/home/score.svg'
import appArt from '../../assets/images/home/app-phone.svg'

const products = [
  {title:'Loans',description:'Home, Personal, Business and more',action:'Explore Loans',image:loanArt,shade:'peach'},
  {title:'Credit Cards',description:'Compare cards, check eligibility and apply',action:'Explore Cards',image:cardsArt,shade:'mint'},
  {title:'Investments',description:'Mutual Funds, SIPs and wealth solutions',action:'Explore Investments',image:investmentArt,shade:'cream'},
  {title:'Credit Score',description:'Check your credit score and get personalised tips',action:'Check Score',image:scoreArt,shade:'sage'},
]
const calculators = [
  {icon:'▦',title:'Loan EMI',unit:'Calculator'},
  {icon:'♙',title:'Loan Eligibility',unit:'Calculator'},
  {icon:'▥',title:'SIP',unit:'Calculator'},
  {icon:'▤',title:'FD',unit:'Calculator'},
]
  function Arrow() {return <span aria-hidden="true">→</span>}
  
  export default function Home() {
  const [period, setPeriod] = useState('3M')
  return <main id="top">
    <section className="hero-section container">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">India’s personal finance marketplace <span />
        </p>
        <h1 className="serif">Compare. Choose.<br />Grow Your Money.</h1>
        <p className="hero-description">Find the right loans, credit cards and investment options, check your credit health, and make smarter money decisions — all in one trusted place.</p>
        <div className="hero-buttons">
          <a className="button green" href="#products">Explore Financial Products <Arrow />
          </a>
          <a className="how-link" href="#how-it-works">
            <span className="play">▶</span> How It Works</a>
        </div>
        <div className="hero-benefits">
          <div>
            <span className="benefit-icon">♧</span>Compare<br />Top Options</div>
          <div>
            <span className="benefit-icon">ϟ</span>Quick &<br />Paperless</div>
          <div>
            <span className="benefit-icon">♧</span>Trusted by<br />Millions of Indians</div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-shape green-shape"/>
        <div className="hero-shape coral-shape"/>
        <img src={heroArt} alt="Illustration of a personal finance dashboard showing a credit score of 782" />
      </div>
    </section>
    <section id="products" className="products-section container">
      <div className="section-heading products-heading">
        <div>
          <p className="eyebrow">Explore</p>
          <h2 className="serif">Find the right financial<br />product for you</h2>
        </div>
        <p>A curated range of financial solutions to help you borrow, spend, invest and build a stronger credit profile.</p>
        <a href="#product-grid" className="text-link">View All Products <Arrow />
        </a>
      </div>
      <div id="product-grid" className="product-grid">{products.map(product=>
        <a href={product.title==='Credit Score'?'#credit-health':'#calculators'} className={'product-card '+product.shade} key={product.title}>
          <img src={product.image} alt="" />
          <h3 className="serif">{product.title}</h3>
          <p>{product.description}</p>
          <span>{product.action} <Arrow />
          </span>
        </a>)}</div>
    </section>
    <section id="credit-health" className="credit-section">
      <div className="container credit-layout">
        <div className="credit-copy">
          <p className="eyebrow">Credit Health</p>
          <h2 className="serif">Know Your<br />Credit Health</h2>
          <p>Check your credit score, track changes over time and get simple steps to improve it.</p>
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
    <section id="how-it-works" className="steps-section container">
      <p className="eyebrow">How it works</p>
      <h2 className="serif">Compare and apply in 3 simple steps</h2>
      <div className="steps">
        <div className="step">
          <span className="step-icon">⌕</span>
          <div>
            <b>1. Tell us what you need</b>
            <p>Choose a product and share basic details.</p>
          </div>
        </div>
        <span className="step-arrow">⇢</span>
        <div className="step">
          <span className="step-icon">☷</span>
          <div>
            <b>2. Compare options</b>
            <p>See tailored options from trusted partners.</p>
          </div>
        </div>
        <span className="step-arrow">⇢</span>
        <div className="step">
          <span className="step-icon">✓</span>
          <div>
            <b>3. Apply with ease</b>
            <p>Complete your application online, with minimal paperwork.</p>
          </div>
        </div>
      </div>
    </section>
    <section id="calculators" className="calculators-section container">
      <div className="calculator-intro">
        <p className="eyebrow">Calculators</p>
        <h2 className="serif">Plan better with<br />smart calculators</h2>
        <p>Estimate EMIs, check eligibility and plan your finances with easy-to-use tools.</p>
        <a className="button outline" href="#calculator-list">Explore All Calculators <Arrow />
        </a>
      </div>
      <div id="calculator-list" className="calculator-grid">{calculators.map(item=>
        <a href="#app" className="calculator-card" key={item.title}>
          <span className="calculator-icon">{item.icon}</span>
          <b>{item.title}<br />{item.unit}</b>
          <span className="calculator-arrow">→</span>
        </a>)}</div>
    </section>
    <section id="app" className="app-section container">
      <div className="app-orb"/>
      <img src={appArt} alt="Paisabazaar app preview on a phone" />
      <div className="app-content">
        <p className="eyebrow">The Paisabazaar App <span>────</span>
        </p>
        <h2 className="serif">Your financial companion,<br />anytime, anywhere</h2>
        <div className="app-features">
          <div>
            <span>♧</span>Track your<br />credit health</div>
          <div>
            <span>▱</span>Explore & compare<br />financial products</div>
          <div>
            <span>ϟ</span>Apply on the go<br />with a simple flow</div>
        </div>
        <div className="store-buttons">
          <a href="https://play.google.com/store/search?q=paisabazaar&c=apps">
            <span className="play-store">▶</span>
            <span>GET IT ON<br />
              <b>Google Play</b>
            </span>
          </a>
          <a href="https://apps.apple.com/in/search?term=paisabazaar">
            <span className="apple">●</span>
            <span>Download on the<br />
              <b>App Store</b>
            </span>
          </a>
        </div>
      </div>
    </section>
    <section id="partners" className="partners-section container">
      <div className="partners-title">
        <p className="eyebrow">Our Partners</p>
        <h2 className="serif">Trusted by leading<br />financial institutions</h2>
      </div>
      <div className="partner-logos">
        <strong className="sbi">✦ SBI</strong>
        <strong className="hdfc">✣ HDFC BANK</strong>
        <strong className="icici">◉ ICICI Bank</strong>
        <strong className="axis">▲ AXIS BANK</strong>
        <strong className="kotak">◉ Kotak</strong>
      </div>
      <a href="#partners" className="partner-link">View All Partners <Arrow />
      </a>
    </section>
  </main>
  }
