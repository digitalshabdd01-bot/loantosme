import { BriefcaseBusiness, Laptop, UsersRound, GraduationCap, Stethoscope, UserRound } from 'lucide-react'
import LoanCards from '../LoanCards'
import './LoanByType.css'

const items = [
  { label: 'Salaried Employees', icon: BriefcaseBusiness },
  { label: 'Self Employed', icon: Laptop },
  { label: 'Senior Citizens', icon: UsersRound },
  { label: 'Students', icon: GraduationCap },
  { label: 'Doctors', icon: Stethoscope },
  { label: 'Women', icon: UserRound },
]

export default function LoanByType() {
  return <LoanCards title="Choose Based on Your Requirement" items={items} columns={6} className="pl-by-type" />
}
