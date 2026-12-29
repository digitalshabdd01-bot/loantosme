import { COMPANY_NAME, brandedSvg } from '../../config/company.js'
import logoTemplate from './logo.svg?raw'
import './Logo.css'

const logo = brandedSvg(logoTemplate)

export default function Logo() {
  return (
    <span className="site-logo">
      <img src={logo} alt={COMPANY_NAME} />
    </span>
  )
}
