import { COMPANY_NAME } from './config/company.js'
import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './Componenet/Header/Header'
import Footer from './Componenet/Footer/Footer'
import Home from './Pages/Home/Home'
import PersonalLoan from './Pages/PersonalLoan/PersonalLoan'
import BusinessLoan from './Pages/business/BusinessLoan'
import HomeLoan from './Pages/HomeLoan/HomeLoan'
import OtherLoans from './Pages/Other Loans/otherLoans'
import Login from './Pages/Auth/Login'
import Signup from './Pages/Auth/Signup'
import PasswordRecoveryPending from './Pages/Auth/PasswordRecoveryPending'
import ProtectedRoute from './auth/ProtectedRoute'
import Dashboard from './Pages/Dashboard/Dashboard'
import AdminPortal from './Pages/Admin/AdminPortal'
import './App.css'
import './MobileLoanHero.css'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const pageTitles = { '/personal-loan': 'Personal Loan', '/business-loan': 'Business Loan', '/home-loan': 'Home Loan', '/other-loans': 'Other Loans', '/other-loan': 'Other Loans', '/login': 'Log In', '/signup': 'Sign Up', '/forgot-password': 'Password Recovery', '/dashboard': 'Dashboard' }
    const title = /^\/admin(?:\/|$)/i.test(location.pathname) ? 'Admin Panel' : pageTitles[location.pathname.replace(/\/$/, '')]
    document.title = title ? `${title} | ${COMPANY_NAME}` : `${COMPANY_NAME} | Compare, Choose, Grow Your Money`
  }, [location.pathname])

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash, location.key])

  const dashboardLayout = location.pathname.replace(/\/$/, '') === '/dashboard' || /^\/admin(?:\/|$)/i.test(location.pathname)

  return <>
    {!dashboardLayout && <Header />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/personal-loan" element={<PersonalLoan />} />
      <Route path="/business-loan" element={<BusinessLoan />} />
      <Route path="/home-loan" element={<HomeLoan />} />
      <Route path="/other-loans" element={<OtherLoans />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<PasswordRecoveryPending />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/admin/*" element={<AdminPortal />} />
      <Route path="*" element={<Home />} />
      <Route path="other-loan" element={<OtherLoans/>}/>
    </Routes>
    {!dashboardLayout && <Footer />}
  </>
}
