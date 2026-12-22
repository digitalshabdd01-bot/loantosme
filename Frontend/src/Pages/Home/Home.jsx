import HeroSection from './HeroSection/HeroSection'
import Products from './Products/Products'
import CreditHealth from './CreditHealth/CreditHealth'
import HowItWorks from './HowItWorks/HowItWorks'
import Calculators from './Calculators/Calculators'
import AppPromotion from './AppPromotion/AppPromotion'
import Partners from './Partners/Partners'
import Testimonials from './Testimonials/Testimonials'

export default function Home() {
  return (
    <main id="top">
      <HeroSection />
      <Products />
      <CreditHealth />
      <HowItWorks />
      <Calculators />
      <Testimonials />
      <AppPromotion />
      <Partners />
    </main>
  )
}
