import logo from './logo.svg'
import './Logo.css'

export default function Logo() {
  return (
    <a className="site-logo" href="#top" aria-label="Loan to SME home">
      <img src={logo} alt="Loan to SME" />
    </a>
  )
}
