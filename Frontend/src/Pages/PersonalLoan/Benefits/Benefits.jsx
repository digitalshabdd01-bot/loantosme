import { Zap, Percent, FileText, CalendarDays, ShieldCheck } from 'lucide-react'
import './Benefits.css'

const benefits = [
  { icon: Zap, title: 'Quick Approval', description: 'Streamlined loan process' },
  { icon: Percent, title: 'Interest Rates', description: 'Compare available rates' },
  { icon: FileText, title: 'Minimal Documents', description: 'Simple documentation' },
  { icon: CalendarDays, title: 'Flexible Tenure', description: 'Choose a repayment term' },
  { icon: ShieldCheck, title: 'Secure & Trusted', description: 'Review lender terms' },
]

export default function Benefits() {
  return (
    <section className="pl-benefits" aria-label="Personal loan benefits">
      <div className="container pl-benefits-grid">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div className="pl-benefit" key={title}>
            <span className="pl-benefit-icon"><Icon size={30} strokeWidth={2} aria-hidden="true" /></span>
            <div><strong>{title}</strong><p>{description}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}
