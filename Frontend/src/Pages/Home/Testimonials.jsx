import './Testimonials.css'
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
]

function Stars() {
  return <span className="testimonial-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={22} fill="currentColor" />)}</span>
}

export default function Testimonials() {
  return (
    <section className="testimonials container" aria-labelledby="testimonials-title">
      <p className="testimonials-kicker"><span />TESTIMONIALS<span /></p>
      <h2 id="testimonials-title">What Our Customers Say</h2>
      <div className="testimonial-list">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>
            <Quote className="testimonial-quote" size={44} fill="currentColor" />
            <h3>{item.title}</h3>
            <p className="testimonial-text">{item.text}</p>
            <div className="testimonial-footer">
              <div className="testimonial-person"><span className="testimonial-avatar"><UserRound size={28} /></span><span><strong>{item.name}</strong><small>{item.date}</small></span></div>
              <Stars />
            </div>
          </article>
        ))}
      </div>
      <div className="testimonial-controls" aria-label="Testimonials navigation">
        <button type="button" aria-label="Previous testimonials"><ChevronLeft size={28} /></button>
        <span className="testimonial-dots"><i /><i className="active" /><i /><i /></span>
        <button type="button" aria-label="Next testimonials"><ChevronRight size={28} /></button>
      </div>
    </section>
  )
}
