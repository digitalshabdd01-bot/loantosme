import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, FileText, BriefcaseBusiness, Target } from 'lucide-react'
import { overviewTopics, typeTopics, needTopics, loanTopicId } from '../../Pages/PersonalLoan/loanTopics'
import './PersonalLoanMenu.css'

const groups = [
  { title: 'Overview', icon: FileText, items: overviewTopics, className: 'overview' },
  { title: 'By Type', icon: BriefcaseBusiness, items: typeTopics, className: 'by-type' },
  { title: 'By Need', icon: Target, items: needTopics, className: 'by-need' },
]

export default function PersonalLoanMenu({ onNavigate }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleOutside(event) {
      if (!menuRef.current?.contains(event.target)) setOpen(false)
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  function navigate() {
    setOpen(false)
    onNavigate()
  }

  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
      setOpen(true)
    }
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 821px)').matches) {
      if (!menuRef.current?.contains(document.activeElement)) setOpen(false)
    }
  }

  return (
    <div
      ref={menuRef}
      className={'personal-loan-menu' + (open ? ' is-open' : '')}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="personal-loan-trigger">
        <NavLink to="/personal-loan" onClick={navigate}>Personal Loan</NavLink>
        <button
          ref={toggleRef}
          type="button"
          className="personal-loan-menu-toggle"
          aria-label="Toggle Personal Loan options"
          aria-expanded={open}
          aria-controls="personal-loan-dropdown"
          onClick={() => setOpen(value => !value)}
        >
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      </div>

      <div id="personal-loan-dropdown" className="personal-loan-dropdown" hidden={!open}>
        {groups.map(({ title, icon: Icon, items, className }) => (
          <section className={'personal-loan-menu-group ' + className} key={title}>
            <h3><Icon size={19} aria-hidden="true" />{title}</h3>
            <ul>
              {items.map(({ label }) => (
                <li key={label}>
                  <Link to={'/personal-loan#' + loanTopicId(label)} onClick={navigate}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
