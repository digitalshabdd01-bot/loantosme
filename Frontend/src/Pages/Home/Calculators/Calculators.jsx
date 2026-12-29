import { useEffect, useRef, useState } from 'react'
import { X, Calculator as CalculatorIcon, ClipboardCheck, TrendingUp, Coins } from 'lucide-react'
import Calculator from '../../PersonalLoan/Calculator/Calculator'
import './Calculators.css'

const calculators = [
  { id: 'emi', mobileIcon: CalculatorIcon, icon: '▦', title: 'Loan EMI', unit: 'Calculator' },
  { id: 'eligibility', mobileIcon: ClipboardCheck, icon: '♙', title: 'Loan Eligibility', unit: 'Calculator' },
  { id: 'sip', mobileIcon: TrendingUp, icon: '▥', title: 'SIP', unit: 'Calculator' },
  { id: 'fd', mobileIcon: Coins, icon: '▤', title: 'FD', unit: 'Calculator' },
]

function CalculatorPopup({ mode, onDismiss }) {
  const selectedCalculator = calculators.find(item => item.id === mode)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog ref={dialogRef} className="calculator-modal" aria-labelledby="calculator-popup-title"
      onCancel={event => { event.preventDefault(); onDismiss() }}
      onClick={event => { if (event.target === event.currentTarget) {
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onDismiss()
      } }}>
      <div className="calculator-popup-header">
        <h2 id="calculator-popup-title">{selectedCalculator.title} {selectedCalculator.unit}</h2>
        <button ref={closeRef} type="button" className="calculator-popup-close" aria-label="Close calculator" onClick={onDismiss}><X size={23} aria-hidden="true" /></button>
      </div>
      <Calculator mode={mode} />
    </dialog>
  )
}

export default function Calculators() {
  const [mode, setMode] = useState(null)
  return (
    <section id="calculators" className="calculators-section container">
      <div className="calculator-intro">
        <p className="eyebrow">Calculators</p>
        <h2 className="serif calculator-desktop-title">Plan better with<br />smart calculators</h2>
        <h2 className="calculator-mobile-title">Quick Calculators</h2>
        <a className="button outline" href="#calculator-list">Explore All Calculators <span aria-hidden="true">→</span></a>
      </div>
      <div id="calculator-list" className="calculator-grid">
        {calculators.map(item => (
          <button type="button" className="calculator-card" key={item.id} aria-haspopup="dialog" onClick={() => setMode(item.id)}>
            <span className="calculator-icon" aria-hidden="true">{item.icon}</span>
            <item.mobileIcon className="mobile-calculator-icon" size={26} aria-hidden="true" />
            <b>{item.title}<br />{item.unit}</b>
            <span className="calculator-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      {mode && <CalculatorPopup mode={mode} onDismiss={() => setMode(null)} />}
    </section>
  )
}
