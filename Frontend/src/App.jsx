import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Componenet/Header/Header'
import Footer from './Componenet/Footer/Footer'
import Home from './Pages/Home/Home'
import PersonalLoan from './Pages/PersonalLoan/PersonalLoan'
import BusinessLoan from './Pages/business/BusinessLoan'
import HomeLoan from './Pages/HomeLoan/HomeLoan'
import './App.css'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash, location.key])

  return <>
    <Header />
    {location.pathname.replace(/\/$/, '') === '/personal-loan'
      ? <PersonalLoan />
      : location.pathname.replace(/\/$/, '') === '/business-loan'
        ? <BusinessLoan />
        : location.pathname.replace(/\/$/, '') === '/home-loan'
          ? <HomeLoan />
          : <Home />}
    <Footer />
  </>
}
