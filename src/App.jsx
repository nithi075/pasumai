import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LangContext } from './components/T'
import { OrderProvider } from './components/Order'
import { DataProvider } from './components/Data'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Order from './pages/Order'
import Hall from './pages/Hall'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // let the page render first, then jump to the #section (e.g. /hall#book)
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const readLang = () => {
  try { return localStorage.getItem('pasumai-lang') || 'both' } catch { return 'both' }
}

export default function App() {
  const [lang, setLangState] = useState(readLang)
  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem('pasumai-lang', l) } catch { /* ignore */ }
  }
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <DataProvider>
      <OrderProvider>
        <div className="app" data-lang={lang}>
          <ScrollToTop />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/order" element={<Order />} />
              <Route path="/hall" element={<Hall />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </OrderProvider>
      </DataProvider>
    </LangContext.Provider>
  )
}
