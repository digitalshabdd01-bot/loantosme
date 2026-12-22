import './Products.css'
import loanArt from '../../../assets/images/home/loans.svg'
import cardsArt from '../../../assets/images/home/cards.svg'
import investmentArt from '../../../assets/images/home/investments.svg'
import scoreArt from '../../../assets/images/home/score.svg'

const products = [
  {title:'Loans',description:'Home, Personal, Business and more',action:'Explore Loans',image:loanArt,shade:'peach'},
  {title:'Credit Cards',description:'Compare cards, check eligibility and apply',action:'Explore Cards',image:cardsArt,shade:'mint'},
  {title:'Investments',description:'Mutual Funds, SIPs and wealth solutions',action:'Explore Investments',image:investmentArt,shade:'cream'},
  {title:'Credit Score',description:'Check your credit score and get personalised tips',action:'Check Score',image:scoreArt,shade:'sage'},
]
function Arrow() {return <span aria-hidden="true">→</span>}

export default function Products() {

  return (
    <section id="products" className="products-section container">
      <div className="section-heading products-heading">
        <div>
          <p className="eyebrow">Explore</p>
          <h2 className="serif">Find the right financial<br />product for you</h2>
        </div>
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
  )
}
