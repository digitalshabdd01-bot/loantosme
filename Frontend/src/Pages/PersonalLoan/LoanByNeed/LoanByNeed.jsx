import { needTopics } from '../loanTopics'
import LoanCards from '../LoanCards'
import './LoanByNeed.css'

export default function LoanByNeed() {
  return <LoanCards title="By Need" items={needTopics} columns={8} className="pl-by-need" />
}
