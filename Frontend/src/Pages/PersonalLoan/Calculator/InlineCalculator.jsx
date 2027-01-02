import { useState } from 'react'
import { Calculator as CalculatorIcon, IndianRupee, ClipboardCheck } from 'lucide-react'
import Calculator from './Calculator'
import './InlineCalculator.css'

export default function InlineCalculator() {
  const [mode, setMode] = useState('emi')

  return (
    <section id="personal-loan-calculator" className="pl-inline-calculator" aria-labelledby="pl-inline-calc-title">
      <div className="pl-inline-calc-heading">
        <div>
          <span className="pl-inline-kicker"><CalculatorIcon size={16} aria-hidden="true" /> PLAN YOUR BORROWING</span>
          <h2 className="pl-title" id="pl-inline-calc-title">Personal Loan EMI and Eligibility Calculator</h2>
          <p>Estimate your monthly instalment or explore an illustrative borrowing amount before you apply.</p>
        </div>
      </div>
      <div className="pl-inline-calc-switch" role="group" aria-label="Calculator type">
        <button type="button" aria-pressed={mode === 'emi'} onClick={() => setMode('emi')}><IndianRupee size={18} aria-hidden="true" /> EMI Calculator</button>
        <button type="button" aria-pressed={mode === 'eligibility'} onClick={() => setMode('eligibility')}><ClipboardCheck size={18} aria-hidden="true" /> Eligibility Calculator</button>
      </div>
      <Calculator mode={mode} />
    </section>
  )
}
