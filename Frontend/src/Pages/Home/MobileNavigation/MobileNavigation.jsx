import { House, Layers3, Calculator, LayoutGrid } from 'lucide-react'
import { useState } from 'react'

const items = [
  { id: 'top', label: 'Home', icon: House },
  { id: 'products', label: 'Loans', icon: Layers3 },
  { id: 'calculators', label: 'Calculators', icon: Calculator },
  { id: 'financial-products', label: 'More', icon: LayoutGrid },
]

export default function MobileNavigation() {
  const [active, setActive] = useState('top')
  return (
    <nav className="mobile-home-navigation" aria-label="Mobile homepage shortcuts">
      {items.map(({ id, label, icon: Icon }) => (
        <a key={id} href={'#' + id} className={active === id ? 'is-active' : ''} onClick={() => setActive(id)}>
          <Icon size={23} aria-hidden="true" /><span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
