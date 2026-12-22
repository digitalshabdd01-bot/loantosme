import './Partners.css'
import utib from './logos/utib.svg'
import hdfc from './logos/hdfc.svg'
import icic from './logos/icic.svg'
import kkbk from './logos/kkbk.svg'
import indb from './logos/indb.svg'
import idfb from './logos/idfb.svg'

const banks = [
  { name: 'Axis Bank', logo: utib },
  { name: 'HDFC Bank', logo: hdfc },
  { name: 'ICICI Bank', logo: icic },
  { name: 'Kotak Mahindra Bank', logo: kkbk },
  { name: 'IndusInd Bank', logo: indb },
  { name: 'IDFC FIRST Bank', logo: idfb },
]

export default function Partners() {
  return (
    <section id="partners" className="partners-section">
      <div className="container partners-inner">
        <p className="partners-kicker">Financial Institutions</p>
        <h2>Explore Leading Indian Banks</h2>
        <div className="partner-logos">
          {banks.map(bank => (
            <div className="partner-logo-card" key={bank.name}>
              <img src={bank.logo} alt={bank.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
