import './Calculators.css'

const calculators = [
  {icon:'▦',title:'Loan EMI',unit:'Calculator'},
  {icon:'♙',title:'Loan Eligibility',unit:'Calculator'},
  {icon:'▥',title:'SIP',unit:'Calculator'},
  {icon:'▤',title:'FD',unit:'Calculator'},
]
function Arrow() {return <span aria-hidden="true">→</span>}

export default function Calculators() {

  return (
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
  )
}
