import { typeTopics } from '../loanTopics'
import LoanCards from '../LoanCards'
import './LoanByType.css'

export default function LoanByType() {
  return <LoanCards title="Choose Based on Your Requirement" items={typeTopics} columns={6} className="pl-by-type" />
}
