import { BookOpen, FileText, Wallet, CalendarCheck } from 'lucide-react'
import './LoanGuidance.css'

const guidance = [
  { icon: Wallet, title: 'Check affordability', text: 'Estimate the monthly instalment alongside your existing expenses and repayments.' },
  { icon: FileText, title: 'Understand the full cost', text: 'Review the interest rate, fees and total repayment amount before choosing a loan.' },
  { icon: CalendarCheck, title: 'Review repayment terms', text: 'Check the tenure, payment schedule and applicable early repayment charges.' },
]

export default function LoanGuidance() {
  return (
    <section className="pl-guidance" id="personal-loan-guidance" aria-labelledby="pl-guidance-title">
      <div className="pl-guidance-head">
        <span className="pl-guidance-icon"><BookOpen size={27} aria-hidden="true" /></span>
        <div><span className="pl-guidance-kicker">BORROWING GUIDE</span><h2 id="pl-guidance-title">Guidance on Personal Loans</h2></div>
      </div>
      <p className="pl-guidance-intro">Look beyond the advertised interest rate. Understanding the full cost, repayment obligations and lender terms can help you make an informed decision.</p>
      <div className="pl-guidance-grid">
        {guidance.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={22} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <p className="pl-guidance-note">General educational information, not a personalised loan recommendation.</p>
    </section>
  )
}
