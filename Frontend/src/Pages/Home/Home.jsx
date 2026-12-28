import HeroSection from './HeroSection/HeroSection'
import Products from './Products/Products'
import CreditHealth from './CreditHealth/CreditHealth'
import HowItWorks from './HowItWorks/HowItWorks'
import Calculators from './Calculators/Calculators'
import AppPromotion from './AppPromotion/AppPromotion'
import Partners from './Partners/Partners'
import Testimonials from './Testimonials/Testimonials'
import WhyChoose from './WhyChoose/WhyChoose'
import PromotionalBanner from './PromotionalBanner/PromotionalBanner'
import ApplyBanner from './ApplyBanner/ApplyBanner'
import MobileNavigation from './MobileNavigation/MobileNavigation'
import './Home.css'
import './MobileHome.css'

export default function Home() {
  return (
    <main id="top" className="loan-home">
      <HeroSection />
      <Products />
      <WhyChoose />
      <HowItWorks />
      <PromotionalBanner />
      <CreditHealth />
      <Calculators />
      <Testimonials compact />
      <AppPromotion />
      <Partners />
      <ApplyBanner />
      <MobileNavigation />
    </main>
  )
}
