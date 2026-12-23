import { BriefcaseMedical, Plane, Coins, Heart, CreditCard, ArrowLeftRight, CalendarDays, FileText } from 'lucide-react'
import LoanCards from '../LoanCards'
import './LoanByNeed.css'

const items = [
  { label: 'Medical Loan', icon: BriefcaseMedical },
  { label: 'Travel Loan', icon: Plane },
  { label: 'Debt Consolidation', icon: Coins },
  { label: 'Wedding Loan', icon: Heart },
  { label: 'Overdraft Loan', icon: CreditCard },
  { label: 'Flexi Loan', icon: ArrowLeftRight },
  { label: 'Short Term Loan', icon: CalendarDays },
  { label: 'Term Loan', icon: FileText },
]

export default function LoanByNeed() {
  return <LoanCards title="By Need" items={items} columns={8} className="pl-by-need" />
}
