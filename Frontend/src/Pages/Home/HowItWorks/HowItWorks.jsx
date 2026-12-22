import './HowItWorks.css'


export default function HowItWorks() {

  return (
    <section id="how-it-works" className="steps-section container">
      <p className="eyebrow">How it works</p>
      <h2 className="serif">Compare and apply in 3 simple steps</h2>
      <div className="steps">
        <div className="step">
          <span className="step-icon">⌕</span>
          <div>
            <b>1. Tell us what you need</b>
            <p>Choose a product and share basic details.</p>
          </div>
        </div>
        <span className="step-arrow">⇢</span>
        <div className="step">
          <span className="step-icon">☷</span>
          <div>
            <b>2. Compare options</b>
            <p>See tailored options from trusted partners.</p>
          </div>
        </div>
        <span className="step-arrow">⇢</span>
        <div className="step">
          <span className="step-icon">✓</span>
          <div>
            <b>3. Apply with ease</b>
            <p>Complete your application online, with minimal paperwork.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
