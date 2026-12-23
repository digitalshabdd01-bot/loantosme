import { HandCoins, BadgeCheck, Percent, Smartphone, Gauge, ArrowLeftRight, CreditCard } from 'lucide-react'
import LoanCards from '../LoanCards'
import './LoanAtGlance.css'

const items = [
  { label: 'Personal Loan', icon: HandCoins },
  { label: 'Pre Approved Personal Loan', icon: BadgeCheck },
  { label: 'Interest Rates', icon: Percent },
  { label: 'Personal Loan APP', icon: Smartphone },
  { label: 'Low CIBIL Score Loan', icon: Gauge },
  { label: 'Balance Transfer', icon: ArrowLeftRight },
  { label: 'Loan on Credit Card', icon: CreditCard },
]

export default function LoanAtGlance() {
  return <LoanCards title="Personal Loan at a Glance" items={items} columns={7} className="pl-glance" />
}
