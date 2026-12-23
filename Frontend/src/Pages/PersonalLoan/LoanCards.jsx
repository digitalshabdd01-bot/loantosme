import { loanTopicId } from './loanTopics'

export default function LoanCards({ title, items, columns, className = '' }) {
  return (
    <section className={className}>
      <h2 className="pl-title">{title}</h2>
      <ul className="pl-grid" style={{ '--pl-columns': columns }}>
        {items.map(({ label, icon: Icon }) => (
          <li className="pl-card" key={label} id={loanTopicId(label)}>
            <Icon aria-hidden="true" strokeWidth={2} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
