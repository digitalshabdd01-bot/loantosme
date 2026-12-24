import './Testimonials.css'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, UserRound } from 'lucide-react'

const testimonials = [
  {
    title: 'Paying Credit Card Bills Is Easier Now!',
    text: 'I had three different credit card bills due within 48 hours. The process was smooth and quick. I also got cashback on every payment. Great experience!',
    name: 'Aarti Mittal',
    date: '5-June-2026',
  },
  {
    title: "It's a Great App for Utility Bill Payments.",
    text: 'I recently paid my broadband bill using this app and got cashback. The cashback is not limited to one bill, I get it on every bill payment and mobile recharge. It saves me more!',
    name: 'Aakash Raj',
    date: '1-June-2026',
  },
  {
    title: 'Best App for Bill Payments!',
    text: 'This app has made tracking and paying my bills absolutely easy. I can see all my dues in one place and pay them without any hassle. I also get cashback on every bill. Highly recommended!',
    name: 'Rohan Sinha',
    date: '23-May-2026',
  },
  {
    title: 'A Simple Way to Manage My Finances',
    text: 'The app makes it easy to keep track of my credit cards, loans and payments in one place. Everything feels organised and simple to use.',
    name: 'Neha Sharma',
    date: '18-May-2026',
  },
  {
    title: 'Quick and Helpful Credit Guidance',
    text: 'I checked my credit score and got useful suggestions to improve it. The information was clear and helped me make better financial decisions.',
    name: 'Vikram Mehta',
    date: '12-May-2026',
  },
  {
    title: 'Great Experience from Start to Finish',
    text: 'Comparing different options was quick and transparent. I found the right product without visiting multiple websites or filling out confusing forms.',
    name: 'Priya Kapoor',
    date: '6-May-2026',
  },
]

function Stars() {
  return <span className="testimonial-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={22} fill="currentColor" />)}</span>
}

export default function Testimonials({ compact = false }) {
  const [activeIndex, setActiveIndex] = useState(1)
  const [paused, setPaused] = useState(false)
  const total = testimonials.length
  const moveSlide = (direction) => setActiveIndex((index) => (index + direction + total) % total)

  useEffect(() => {
    if (compact && (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return
    const timer = setInterval(() => setActiveIndex((index) => (index + 1) % total), compact ? 6000 : 4000)
    return () => clearInterval(timer)
  }, [total, compact, paused])

  if (compact) return (
    <section className="container lh-section lh-testimonials" aria-labelledby="lh-testimonials-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}>
      <div className="lh-heading"><h2 id="lh-testimonials-title">What Our <span>Customers Say</span></h2><p>Illustrative testimonials — pending verification.</p></div>
      <div className="lh-testimonial-nav"><button type="button" aria-label="Previous testimonial" onClick={() => moveSlide(-1)}><ChevronLeft size={20} /></button><button type="button" aria-label="Next testimonial" onClick={() => moveSlide(1)}><ChevronRight size={20} /></button></div>
      <div className="lh-testimonial-grid">
        {[0,1,2].map(offset => {
          const item = testimonials[(activeIndex + offset) % total]
          return <article className="lh-testimonial-card" key={item.name}>
            <span className="lh-testimonial-avatar"><UserRound size={25} aria-hidden="true" /></span>
            <div><Stars /><h3>{item.title}</h3><p>{item.text}</p><strong>{item.name}</strong></div>
          </article>
        })}
      </div>
    </section>
  )

  return (
    <section className="testimonials container" aria-labelledby="testimonials-title">
      <p className="testimonials-kicker"><span />TESTIMONIALS<span /></p>
      <h2 id="testimonials-title">What Our Customers Say</h2>
      <div className="testimonial-list">
        {testimonials.map((item, index) => {
          const rawOffset = index - activeIndex
          const offset = rawOffset > total / 2 ? rawOffset - total : rawOffset < -total / 2 ? rawOffset + total : rawOffset
          const distance = Math.abs(offset)
          return (
          <article className={'testimonial-card' + (offset === 0 ? ' is-active' : '')} key={item.name} style={{ transform: `translateX(calc(-50% + ${offset * 106}%)) scale(${distance === 0 ? 1 : .82}) rotateY(${offset === 0 ? 0 : offset > 0 ? -18 : 18}deg)`, opacity: distance > 2 ? 0 : distance === 0 ? 1 : .72, zIndex: 10 - distance }}>
            <Quote className="testimonial-quote" size={44} fill="currentColor" />
            <h3>{item.title}</h3>
            <p className="testimonial-text">{item.text}</p>
            <div className="testimonial-footer">
              <div className="testimonial-person"><span className="testimonial-avatar"><UserRound size={28} /></span><span><strong>{item.name}</strong><small>{item.date}</small></span></div>
              <Stars />
            </div>
          </article>
          )
        })}
      </div>
      <div className="testimonial-controls" aria-label="Testimonials navigation">
        <button type="button" aria-label="Previous testimonials" onClick={() => moveSlide(-1)}><ChevronLeft size={28} /></button>
        <span className="testimonial-dots">{testimonials.map((item, index) => <i className={index === activeIndex ? 'active' : ''} key={item.name} />)}</span>
        <button type="button" aria-label="Next testimonials" onClick={() => moveSlide(1)}><ChevronRight size={28} /></button>
      </div>
    </section>
  )
}
