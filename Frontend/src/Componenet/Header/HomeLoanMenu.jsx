import { BriefcaseBusiness, FileText, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'

const groups = [
  {
    title: 'Overview',
    icon: FileText,
    links: [
      ['Home Loan', 'home-loan-overview'],
      ['Home Loan Interest Rates', 'home-loan-interest-rates'],
      ['Home Loan Balance Transfer', 'home-loan-balance-transfer'],
      ['Home Loan Low CIBIL Score', 'home-loan-low-cibil'],
    ],
  },
  {
    title: 'By Schemes',
    icon: Layers3,
    links: [
      ['Home Renovation Loan', 'home-renovation-loan'],
      ['Plot Loan', 'plot-loan'],
      ['Top Up Home Loan', 'top-up-home-loan'],
      ['Home Construction Loan', 'home-construction-loan'],
      ['NRI Home Loan', 'nri-home-loan'],
      ['Home Extension Loan', 'home-extension-loan'],
    ],
  },
  {
    title: 'By Profession',
    icon: BriefcaseBusiness,
    links: [
      ['Home Loan for Self Employed', 'home-loan-self-employed'],
      ['Home Loan for Women', 'home-loan-women'],
    ],
  },
]

export default function HomeLoanMenu({ onNavigate }) {
  return (
    <div className="home-loan-menu" aria-label="Home Loan categories">
      {groups.map(({ title, icon: Icon, links }) => (
        <section className="home-loan-menu-group" key={title}>
          <h2><Icon size={19} aria-hidden="true" />{title}</h2>
          <ul>
            {links.map(([label, anchor]) => (
              <li key={anchor}>
                <Link to={'/home-loan#' + anchor} onClick={onNavigate}>{label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
