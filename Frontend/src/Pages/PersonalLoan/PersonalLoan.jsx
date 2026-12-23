import Hero from './Hero/Hero'
import Benefits from './Benefits/Benefits'
import Overview from './Overview/Overview'
import LoanAtGlance from './LoanAtGlance/LoanAtGlance'
import LoanByType from './LoanByType/LoanByType'
import LoanByNeed from './LoanByNeed/LoanByNeed'
import ApplyBanner from './ApplyBanner/ApplyBanner'
import './PersonalLoan.css'

export default function PersonalLoan() {
  return (
    <main className="personal-loan">
      <Hero />
      <Benefits />
      <div className="container pl-content">
        <Overview />
        <LoanAtGlance />
        <LoanByType />
        <LoanByNeed />
        <ApplyBanner />
      </div>
    </main>
  )
}
