import './AppPromotion.css'
import appArt from '../../../assets/images/home/app-phone.svg'


export default function AppPromotion() {

  return (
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
  )
}
