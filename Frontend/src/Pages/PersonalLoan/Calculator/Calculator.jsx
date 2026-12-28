import { useId, useState } from 'react'
import { ArrowRight, Calculator as CalculatorIcon, ClipboardCheck, TrendingUp, Wallet } from 'lucide-react'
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

function ResultCard({ label, amount, rows, totalLabel, total, loan = true }) {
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
      {loan && <>
        <button type="button" className="pl-button pl-calc-apply" disabled title="Application form coming soon">Apply Now <ArrowRight size={20} aria-hidden="true" /></button>
        <p className="pl-calc-apply-note">Online application coming soon.</p>
      </>}
    </div>
  </div>
}

export default function Calculator({ mode, onModeChange }) {
  const eligibility = mode === 'eligibility'
  const sip = mode === 'sip'
  const fd = mode === 'fd'
  const [amount, setAmount] = useState(500000)
  const [rate, setRate] = useState(10)
  const [months, setMonths] = useState(36)
  const [income, setIncome] = useState(50000)
  const [existingEmi, setExistingEmi] = useState(5000)
  const [eligibilityRate, setEligibilityRate] = useState(10)
  const [eligibilityMonths, setEligibilityMonths] = useState(36)
  const [sipAmount, setSipAmount] = useState(5000)
  const [sipRate, setSipRate] = useState(12)
  const [sipYears, setSipYears] = useState(10)
  const [fdAmount, setFdAmount] = useState(100000)
  const [fdRate, setFdRate] = useState(7)
  const [fdYears, setFdYears] = useState(3)

  const emi = payment(amount, rate, months)
  const total = emi * months
  const affordableEmi = Math.max(0, income * 0.4 - existingEmi)
  const eligibleAmount = principal(affordableEmi, eligibilityRate, eligibilityMonths)
  const sipMonths = sipYears * 12
  const invested = sipAmount * sipMonths
  const growth = Math.pow(1 + sipRate / 100, 1 / 12) - 1
  const sipValue = growth === 0 ? invested : sipAmount * Math.expm1(sipMonths * Math.log1p(growth)) / growth
  const fdValue = fdAmount * Math.pow(1 + fdRate / 400, fdYears * 4)
  const title = eligibility ? 'Estimate Your Personal Loan Eligibility' : sip ? 'Calculate Your SIP Returns' : fd ? 'Calculate Your FD Maturity Amount' : 'Calculate Your Personal Loan EMI'
  const tabs = [{ id: 'emi', label: 'EMI Calculator', icon: CalculatorIcon }, { id: 'eligibility', label: 'Eligibility Calculator', icon: ClipboardCheck }, { id: 'sip', label: 'SIP Calculator', icon: TrendingUp }, { id: 'fd', label: 'FD Calculator', icon: Wallet }]

  return <section className="pl-calculator" aria-labelledby="pl-calc-heading">
    <nav className="pl-calc-tabs" aria-label="Choose calculator">
      {tabs.map(({ id, label, icon: Icon }) => <button type="button" key={id} className={mode === id ? 'selected' : ''} aria-pressed={mode === id} onClick={() => onModeChange(id)}><Icon size={19} aria-hidden="true" />{label}</button>)}
    </nav>
    <div className="pl-calc-panel">
      <div className="pl-calc-inputs">
        <h2 id="pl-calc-heading">{title}</h2>
        <div className="pl-calc-fields" key={mode}>
          {sip ? <>
            <RangeField label="Monthly Investment" value={sipAmount} onChange={setSipAmount} min={500} max={200000} step={100} format={rupees} minLabel="500" maxLabel="2L" />
            <RangeField label="Expected Annual Return" value={sipRate} onChange={setSipRate} min={0} max={30} step={0.1} format={value => Number(value.toFixed(1)) + '%'} />
            <RangeField label="Investment Period" value={sipYears} onChange={setSipYears} min={1} max={40} format={value => value + ' Yrs'} />
          </> : fd ? <>
            <RangeField label="Deposit Amount" value={fdAmount} onChange={setFdAmount} min={1000} max={5000000} step={1000} format={rupees} minLabel="1K" maxLabel="50L" />
            <RangeField label="Interest Rate (Yearly)" value={fdRate} onChange={setFdRate} min={0} max={15} step={0.1} format={value => Number(value.toFixed(1)) + '%'} />
            <RangeField label="Deposit Tenure" value={fdYears} onChange={setFdYears} min={1} max={10} format={value => value + ' Yrs'} />
          </> : eligibility ? <>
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
        {sip ? <ResultCard label="Estimated Investment Value" amount={sipValue} rows={ [['Total Invested', invested], ['Estimated Returns', sipValue - invested]] } totalLabel="Estimated Total Value" total={sipValue} loan={false} />
          : fd ? <ResultCard label="Estimated Maturity Amount" amount={fdValue} rows={ [['Deposit Amount', fdAmount], ['Estimated Interest', fdValue - fdAmount]] } totalLabel="Total Maturity Amount" total={fdValue} loan={false} />
          : eligibility
          ? <ResultCard label="Estimated Eligible Loan Amount" amount={eligibleAmount} rows={ [['Monthly Take-Home Income', income], ['Existing Monthly EMIs', existingEmi]] } totalLabel="Estimated Available EMI" total={affordableEmi} />
          : <ResultCard label="Your Monthly EMI Payment" amount={emi} rows={ [['Principal Amount', amount], ['Interest Amount', total - amount]] } totalLabel="Total Amount" total={total} />}
      </div>
    </div>
    <p className="pl-calc-disclaimer">{sip ? 'Illustrative projection assuming monthly investments at the end of each month and a constant effective annual return. Actual market returns may vary or be negative. Fees and taxes excluded.' : fd ? 'Illustrative cumulative FD estimate with quarterly compounding at a constant annual rate. Actual bank terms, taxes and early withdrawal charges may differ.' : eligibility ? 'Illustrative estimate assuming total monthly EMIs can be up to 40% of take-home income. Actual eligibility depends on lender policy, credit profile, income and other obligations; not an approval.' : 'Illustrative reducing-balance EMI calculation. Actual rates, tenure, fees and repayment amounts depend on lender terms. Fees and taxes are excluded.'}</p>
  </section>
}
