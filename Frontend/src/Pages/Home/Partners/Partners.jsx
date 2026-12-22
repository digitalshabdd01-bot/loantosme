import './Partners.css'

function Arrow() {return <span aria-hidden="true">→</span>}

export default function Partners() {

  return (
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
  )
}
