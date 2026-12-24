import { ListChecks, ClipboardCheck, IndianRupee, ChevronRight } from 'lucide-react'
import './HowItWorks.css'

const steps = [
  { icon: ListChecks, title: 'Share Your Details', description: 'Choose a product and share basic information.' },
  { icon: ClipboardCheck, title: 'Check Eligibility', description: 'Review requirements and compare suitable loan options.' },
  { icon: IndianRupee, title: 'Apply Online', description: 'Complete your application with the selected lender.' },
]

export default function HowItWorks() {
  return <section id="how-it-works" className="container lh-section lh-how">
    <div className="lh-heading"><h2>Get Your Loan in <span>3 Simple Steps</span></h2><p>Explore the process and choose the right loan for your needs.</p></div>
    <ol className="lh-steps">
      {steps.map(({ icon: Icon, title, description }, index) => (
        <li key={title}>
          <span className="lh-step-icon"><Icon aria-hidden="true" /><b>{index + 1}</b></span>
          <div><h3>{title}</h3><p>{description}</p></div>
          {index < steps.length - 1 && <ChevronRight className="lh-step-arrow" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  </section>
}
