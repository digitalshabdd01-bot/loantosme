import {
  HandCoins, BadgeCheck, Percent, Smartphone, Gauge, ArrowLeftRight,
  CreditCard, BriefcaseBusiness, Laptop, UsersRound, GraduationCap,
  Stethoscope, UserRound, BriefcaseMedical, Plane, Coins, Heart,
  CalendarDays, FileText,
} from 'lucide-react'

export const overviewTopics = [
  { label: 'Personal Loan', icon: HandCoins },
  { label: 'Pre Approved Personal Loan', icon: BadgeCheck },
  { label: 'Personal Loan Interest Rates', icon: Percent },
  { label: 'Personal Loan APP', icon: Smartphone },
  { label: 'Personal Loan Low CIBIL Score', icon: Gauge },
  { label: 'Personal Loan Balance Transfer', icon: ArrowLeftRight },
  { label: 'Loan on Credit Card', icon: CreditCard },
]

export const typeTopics = [
  { label: 'Loan for Salaried Employees', icon: BriefcaseBusiness },
  { label: 'Loan for Self Employed', icon: Laptop },
  { label: 'Loan for Senior Citizens', icon: UsersRound },
  { label: 'Loan for Students', icon: GraduationCap },
  { label: 'Loan for Doctors', icon: Stethoscope },
  { label: 'Loan for Women', icon: UserRound },
]

export const needTopics = [
  { label: 'Medical Loan', icon: BriefcaseMedical },
  { label: 'Travel Loan', icon: Plane },
  { label: 'Debt Consolidation Loan', icon: Coins },
  { label: 'Wedding Loan', icon: Heart },
  { label: 'Overdraft Loan', icon: CreditCard },
  { label: 'Flexi Loan', icon: ArrowLeftRight },
  { label: 'Short Term Loan', icon: CalendarDays },
  { label: 'Term Loan', icon: FileText },
]

export function loanTopicId(label) {
  return 'pl-topic-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}
