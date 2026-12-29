import { ArrowRight } from 'lucide-react'
import { COMPANY_NAME } from '../../../config/company.js'
import './HowToApply.css'

const steps = [
  'Enter your mobile number & Verify with the OTP',
  'Provide your income, employer type and other essential details.',
  'Select the best-suited loan option and complete KYC',
  'Get the money disbursed to your account',
]

// Crisp, original vector illustrations with the approved green and gold palette.
function StepIllustration({ index }) {
  return <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
    {index === 0 && <>
      <rect x="19" y="9" width="49" height="78" rx="10" fill="#087645" />
      <rect x="24" y="15" width="39" height="65" rx="5" fill="#f0faf4" />
      <rect x="35" y="12" width="17" height="5" rx="2.5" fill="#087645" />
      <path d="M35 26l7 8-4 4c4 6 7 8 13 11l4-5 8 6c-2 7-6 10-12 7-13-6-21-17-22-25 0-4 3-6 6-6Z" fill="#26a65b" />
      <rect x="30" y="61" width="30" height="12" rx="4" fill="#d0edda" />
      {[36,42,48,54].map(x => <circle key={x} cx={x} cy="67" r="2" fill="#087645" />)}
      <circle cx="73" cy="49" r="15" fill="#2bac51" />
      <path d="m66 49 5 5 9-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>}
    {index === 1 && <>
      <rect x="15" y="16" width="59" height="70" rx="9" fill="#087645" />
      <rect x="21" y="23" width="47" height="57" rx="5" fill="#f1faf4" />
      <rect x="31" y="12" width="27" height="13" rx="5" fill="#1b9a53" />
      <circle cx="44" cy="13" r="6" fill="#1b9a53" />
      {[37,51,65].map(y => <g key={y}>
        <path d={'M28 '+y+'l4 4 7-8'} fill="none" stroke="#13a253" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d={'M44 '+y+'h15'} stroke="#77b99a" strokeWidth="3.5" strokeLinecap="round" />
      </g>)}
      <path d="m53 73 24-35 12 8-24 35-14 4Z" fill="#f4b323" />
      <path d="m77 38 4-6c2-3 5-3 8-1l4 3c3 2 3 5 1 8l-5 4Z" fill="#ef8e64" />
      <path d="m51 85 3-12 11 8Z" fill="#b57d44" />
    </>}
    {index === 2 && <>
      <rect x="12" y="16" width="64" height="70" rx="8" fill="#aed0c5" />
      <rect x="16" y="12" width="57" height="69" rx="8" fill="#eff8f4" />
      <path d="M24 12h41a8 8 0 0 1 8 8v13H16V20a8 8 0 0 1 8-8Z" fill="#087645" />
      <rect x="25" y="20" width="38" height="7" rx="3" fill="#fff" />
      <circle cx="32" cy="46" r="7" fill="#65b997" />
      <path d="M22 58c0-11 20-11 20 0" fill="#65b997" />
      <path d="M48 45h15M48 54h15M25 67h35" stroke="#79aeb5" strokeWidth="4" strokeLinecap="round" />
      <path d="M73 40 89 47v14c0 12-11 19-16 22-5-3-16-10-16-22V47Z" fill="#11964f" />
      <path d="m65 61 5 5 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>}
    {index === 3 && <>
      <path d="M8 34 44 10l36 24v7H8Z" fill="#087645" />
      <path d="m18 34 26-17 26 17Z" fill="#bde9ce" />
      <circle cx="44" cy="27" r="5" fill="#087645" />
      <rect x="15" y="39" width="58" height="7" rx="2" fill="#15944d" />
      {[19,37,55].map(x => <rect key={x} x={x} y="46" width="11" height="29" rx="2" fill="#26a65b" />)}
      <rect x="11" y="75" width="65" height="8" rx="3" fill="#087645" />
      {[83,76,69].map(y => <g key={y}><rect x="62" y={y-5} width="27" height="8" rx="4" fill="#eaa819" /><ellipse cx="75.5" cy={y-5} rx="13.5" ry="4.5" fill="#ffd052" /></g>)}
      <circle cx="83" cy="57" r="12" fill="#f1ae20" /><circle cx="83" cy="57" r="9.5" fill="#ffd052" />
      <path d="M79 52h8m-8 4h8m-8-4c7 0 7 9 0 9l7 5" fill="none" stroke="#986016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>}
  </svg>
}

export default function HowToApply() {
  return <section className="pl-how-apply" id="personal-loan-how-to-apply" aria-labelledby="pl-how-apply-title">
    <h2 id="pl-how-apply-title">How to Apply for a Personal Loan at <span>{COMPANY_NAME}</span>?</h2>
    <p className="pl-how-intro">Your CIBIL score is one of the first things that a lender, bank or NBFC will check while evaluating your loan or credit card application. Your credit score shows lenders whether you are a reliable borrower with minimum risk or a risky one, as well as the likelihood of you repaying a new loan on time.</p>
    <div className="pl-how-track">
      <svg className="pl-how-wave" viewBox="0 0 900 82" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 4 C50 4 85 76 150 76 S250 4 300 4 S385 76 450 76 S550 4 600 4 S685 76 750 76 S850 4 900 4" fill="none" stroke="#b9c6bf" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="pl-how-steps">
        {steps.map((description, index) => <li key={description}>
          <div className="pl-how-icon"><StepIllustration index={index} /></div>
          <span className="pl-how-label">STEP {index + 1}</span>
          <p>{description}</p>
        </li>)}
      </ol>
    </div>
    <div className="pl-how-action">
      <button className="pl-button pl-how-button" type="button" disabled title="Online applications coming soon">Apply Now <ArrowRight size={21} aria-hidden="true" /></button>
      <small>Illustrative application process. Online applications coming soon; loan approval and disbursal depend on the lender.</small>
    </div>
  </section>
}
