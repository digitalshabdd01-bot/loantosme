import { Link } from 'react-router-dom'
import { ArrowRight, UserRound, BriefcaseBusiness, House, Layers3 } from 'lucide-react'
import personalImage from '../assets/personal.webp'
import businessImage from '../assets/business.webp'
import homeImage from '../assets/home.webp'
import otherImage from '../assets/other.webp'
import loanArt from './icons/loans.svg'
import cardsArt from './icons/cards.svg'
import investmentArt from './icons/investments.svg'
import scoreArt from './icons/score.svg'
import './Products.css'

const categories = [
  { title: 'Personal Loan', description: 'Meet your immediate financial needs.', route: '/personal-loan', image: personalImage, icon: UserRound, tone: 'mint' },
  { title: 'Business Loan', description: 'Explore funding to start or grow your business.', route: '/business-loan', image: businessImage, icon: BriefcaseBusiness, tone: 'cream' },
  { title: 'Home Loan', description: 'Find a loan for your dream home.', route: '/home-loan', image: homeImage, icon: House, tone: 'blue' },
  { title: 'Other Loans', description: 'Explore additional options for your diverse needs.', route: '/other-loans', image: otherImage, icon: Layers3, tone: 'lavender' },
]

const products = [
  { title: 'Loans', description: 'Home, personal, business and more', action: 'Explore Loans', image: loanArt, href: '#products' },
  { title: 'Credit Cards', description: 'Explore cards and eligibility information', action: 'Explore Cards', image: cardsArt, href: '#calculators' },
  { title: 'Investments', description: 'Mutual funds, SIPs and wealth solutions', action: 'Explore Investments', image: investmentArt, href: '#calculators' },
  { title: 'Credit Score', description: 'Understand your credit health', action: 'Check Score', image: scoreArt, href: '#credit-health' },
]

export default function Products() {
  return (
    <section id="products" className="container lh-section lh-products">
      <div className="lh-heading">
        <h2>Explore Loans <span>by Category</span></h2>
        <p>Choose from a range of loan options designed for your personal, business and lifestyle needs.</p>
      </div>
      <div className="lh-category-grid">
        {categories.map(({ title, description, route, image, icon: Icon, tone }) => (
          <Link className={'lh-category-card ' + tone} to={route} key={title}>
            <div className="lh-category-image"><img src={image} alt="" loading="lazy" /></div>
            <div className="lh-category-content">
              <span className="lh-category-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}<ArrowRight size={19} aria-hidden="true" /></h3>
              <p>{description}</p>
            </div>
          </Link>
        ))}
      </div>
      <div id="financial-products" className="lh-financial-products">
        <div className="lh-heading"><h2>More Financial <span>Products</span></h2></div>
        <div id="product-grid" className="lh-financial-grid">
          {products.map(product => (
            <a href={product.href} key={product.title}>
              <img src={product.image} alt="" loading="lazy" />
              <div><h3>{product.title}</h3><p>{product.description}</p><span>{product.action} <ArrowRight size={14} aria-hidden="true" /></span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
