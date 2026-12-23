import { overviewTopics } from '../loanTopics'
import LoanCards from '../LoanCards'
import './LoanAtGlance.css'

export default function LoanAtGlance() {
  return <LoanCards title="Personal Loan at a Glance" items={overviewTopics} columns={7} className="pl-glance" />
}
