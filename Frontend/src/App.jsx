import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Componenet/Header/Header'
import Footer from './Componenet/Footer/Footer'
import Home from './Pages/Home/Home'
import './App.css'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }, [location.hash, location.key])

  return <>
    <Header />
    <Home />
    <Footer />
  </>
}
