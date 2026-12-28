import { useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Calculator as CalculatorIcon, ClipboardCheck } from 'lucide-react'
import './Calculator.css'

const rupees = value => '₹' + Math.round(value).toLocaleString('en-IN')
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const monthlyRate = rate => rate / 1200

function payment(principal, annualRate, months) {
  const r = monthlyRate(annualRate)
  return r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r))
}

function principal(emi, annualRate, months) {
  const r = monthlyRate(annualRate)
  return r === 0 ? emi * months : emi * -Math.expm1(-months * Math.log1p(r)) / r
}

function RangeField({ label, value, onChange, min, max, step = 1, format = String, minLabel, maxLabel, editScale = 1, children }) {
  const id = useId()
  const [draft, setDraft] = useState(null)
  const progress = (value - min) / (max - min) * 100
  function commit() {
    if (draft !== null && draft.trim() !== '' && Number.isFinite(Number(draft))) {
      const next = Number(draft) * editScale
      onChange(clamp(min + Math.round((next - min) / step) * step, min, max))
    }
    setDraft(null)
  }
  return (
    <div className="pl-calc-field">
      <div className="pl-calc-field-head">
        <div className="pl-calc-label-group">
          <label htmlFor={id}>{label}</label>
          {children}
        </div>
        <input className="pl-calc-number" type="text" inputMode="decimal" aria-label={'Edit ' + label}
          value={draft ?? format(value)}
          onFocus={() => setDraft(String(Number((value / editScale).toFixed(2))))}
          onChange={event => {
            const next = event.target.value
            if (!/^\d*\.?\d*$/.test(next)) return
            setDraft(next)
            const number = Number(next) * editScale
            if (next.trim() !== '' && Number.isFinite(number) && number >= min && number <= max) {
              onChange(clamp(min + Math.round((number - min) / step) * step, min, max))
            }
          }}
          onBlur={commit} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }}
        />
      </div>
      <input id={id} className="pl-calc-range" type="range" min={min} max={max} step={step} value={value}
        onChange={event => { setDraft(null); onChange(Number(event.target.value)) }}
        aria-valuetext={format(value)} style={{ '--pl-calc-progress': progress + '%' }} />
      <div className="pl-calc-limits"><span>{minLabel ?? format(min)}</span><span>{maxLabel ?? format(max)}</span></div>
    </div>
  )
}

function TenureField({ months, setMonths }) {
  const [years, setYears] = useState(true)
  return <RangeField key={years ? 'yr' : 'mo'} label="Loan Tenure" value={months} onChange={setMonths}
    min={12} max={240} step={1} editScale={years ? 12 : 1}
    format={value => years ? Number((value / 12).toFixed(2)) + ' Yrs' : value + ' Mo'}
    minLabel={years ? '1Y' : '12M'} maxLabel={years ? '20Y' : '240M'}>
    <div className="pl-calc-units" aria-label="Tenure unit">
      <button type="button" aria-pressed={!years} onClick={() => setYears(false)}>Mo</button>
      <button type="button" aria-pressed={years} onClick={() => setYears(true)}>Yr</button>
    </div>
  </RangeField>
}

function ResultCard({ label, amount, rows, totalLabel, total }) {
  return <div className="pl-calc-result" aria-live="polite" aria-atomic="true">
    <div className="pl-calc-result-heading">
      <p>{label}</p>
      <strong>{rupees(amount)}</strong>
    </div>
    <div className="pl-calc-result-body">
      <dl>
        {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{rupees(value)}</dd></div>)}
        <div className="pl-calc-total"><dt>{totalLabel}</dt><dd>{rupees(total)}</dd></div>
      </dl>
      <button type="button" className="pl-button pl-calc-apply" disabled title="Application form coming soon">Apply Now <ArrowRight size={20} aria-hidden="true" /></button>
      <p className="pl-calc-apply-note">Online application coming soon.</p>
    </div>
  </div>
}

export default function Calculator() {
  const { hash } = useLocation()
  const eligibility = hash === '#eligibility-calculator'
  const [amount, setAmount] = useState(500000)
  const [rate, setRate] = useState(10)
  const [months, setMonths] = useState(36)
  const [income, setIncome] = useState(50000)
  const [existingEmi, setExistingEmi] = useState(5000)
  const [eligibilityRate, setEligibilityRate] = useState(10)
  const [eligibilityMonths, setEligibilityMonths] = useState(36)

  const emi = payment(amount, rate, months)
  const total = emi * months
  const affordableEmi = Math.max(0, income * 0.4 - existingEmi)
  const eligibleAmount = principal(affordableEmi, eligibilityRate, eligibilityMonths)

  return <section className="pl-calculator" id="emi-calculator" aria-labelledby="pl-calc-heading">
    <span id="eligibility-calculator" className="pl-calc-anchor" aria-hidden="true" />
    <nav className="pl-calc-tabs" aria-label="Personal loan calculators">
      <Link to="/personal-loan#emi-calculator" className={!eligibility ? 'selected' : ''} aria-current={!eligibility ? 'true' : undefined}><CalculatorIcon size={19} aria-hidden="true" />EMI Calculator</Link>
      <Link to="/personal-loan#eligibility-calculator" className={eligibility ? 'selected' : ''} aria-current={eligibility ? 'true' : undefined}><ClipboardCheck size={19} aria-hidden="true" />Eligibility Calculator</Link>
    </nav>
    <div className="pl-calc-panel">
      <div className="pl-calc-inputs">
        <h2 id="pl-calc-heading">{eligibility ? 'Estimate Your Personal Loan Eligibility' : 'Calculate Your Personal Loan EMI'}</h2>
        <div className="pl-calc-fields" key={eligibility ? 'eligibility' : 'emi'}>
          {eligibility ? <>
            <RangeField label="Monthly Take-Home Income" value={income} onChange={setIncome} min={10000} max={500000} step={1} format={rupees} minLabel="10K" maxLabel="5L" />
            <RangeField label="Existing Monthly EMIs" value={existingEmi} onChange={setExistingEmi} min={0} max={200000} step={1} format={rupees} minLabel="0" maxLabel="2L" />
            <RangeField label="Interest Rate (Yearly)" value={eligibilityRate} onChange={setEligibilityRate} min={8} max={30} step={0.01} format={value => Number(value.toFixed(2)) + '%'} />
            <TenureField months={eligibilityMonths} setMonths={setEligibilityMonths} />
          </> : <>
            <RangeField label="Enter Loan Amount" value={amount} onChange={setAmount} min={50000} max={5000000} step={1} format={rupees} minLabel="50K" maxLabel="50L" />
            <RangeField label="Interest Rate (Yearly)" value={rate} onChange={setRate} min={8} max={30} step={0.01} format={value => Number(value.toFixed(2)) + '%'} />
            <TenureField months={months} setMonths={setMonths} />
          </>}
        </div>
      </div>
      <div className="pl-calc-summary">
        {eligibility
          ? <ResultCard label="Estimated Eligible Loan Amount" amount={eligibleAmount} rows={ [['Monthly Take-Home Income', income], ['Existing Monthly EMIs', existingEmi]] } totalLabel="Estimated Available EMI" total={affordableEmi} />
          : <ResultCard label="Your Monthly EMI Payment" amount={emi} rows={ [['Principal Amount', amount], ['Interest Amount', total - amount]] } totalLabel="Total Amount" total={total} />}
      </div>
    </div>
    <p className="pl-calc-disclaimer">{eligibility ? 'Illustrative estimate assuming total monthly EMIs can be up to 40% of take-home income. Actual eligibility depends on lender policy, credit profile, income and other obligations; not an approval.' : 'Illustrative reducing-balance EMI calculation. Actual rates, tenure, fees and repayment amounts depend on lender terms. Fees and taxes are excluded.'}</p>
  </section>
}
