import { useEffect, useRef } from 'react'
import Hero from './Hero/Hero'
import Benefits from './Benefits/Benefits'
import Overview from './Overview/Overview'
import InlineCalculator from './Calculator/InlineCalculator'
import LoanGuidance from './LoanGuidance/LoanGuidance'
import Eligibility from './Eligibility/Eligibility'
import LoanProcess from './LoanProcess/LoanProcess'
import HowToApply from './HowToApply/HowToApply'
import LoanAtGlance from './LoanAtGlance/LoanAtGlance'
import LoanByType from './LoanByType/LoanByType'
import LoanByNeed from './LoanByNeed/LoanByNeed'
import ApplyBanner from './ApplyBanner/ApplyBanner'
import './PersonalLoan.css'
import './PersonalLoanAnimations.css'

export default function PersonalLoan() {
  const pageRef = useRef(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Play each scroll reveal once; leave content visible if observers are unavailable.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('pl-motion-entered')
        observer.unobserve(target)
      })
    }, { threshold: 0.15 })

    page.querySelectorAll('.pl-benefit, .pl-overview img, .pl-card, .pl-apply-banner').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="personal-loan" ref={pageRef}>
      <Hero />
      <Benefits />
      <div className="container pl-content">
        <InlineCalculator />
        <Overview />
        <LoanProcess />
        <LoanGuidance />
        <HowToApply />
        <LoanAtGlance />
        <Eligibility />
        <LoanByType />
        <LoanByNeed />
        <ApplyBanner />
      </div>
    </main>
  )
}
