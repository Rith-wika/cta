import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import SubscribeModal from './components/SubscribeModal'
import { pageVariants } from './components/Motion'
import Home from './pages/Home'
import { Vision, Goals } from './pages/About'
import { Executive, Advisory, Trustees, PastPresidents } from './pages/Team'
import Benefits from './pages/Benefits'
import Membership from './pages/Membership'
import Sponsors from './pages/Sponsors'
import { Events, EventDetail } from './pages/Events'
import { Contact, Login, Donate, Gallery, NotFound } from './pages/Misc'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Shell() {
  const location = useLocation()
  const [sub, setSub] = useState(false)
  return (
    <div className="font-sans overflow-x-clip bg-cream text-ink">
      <ScrollTop />
      <Header onSubscribe={() => setSub(true)} />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/vision-mission" element={<Vision />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/executive-committee" element={<Executive />} />
            <Route path="/advisory-board" element={<Advisory />} />
            <Route path="/board-of-trustees" element={<Trustees />} />
            <Route path="/past-presidents" element={<PastPresidents />} />
            <Route path="/member-benefits" element={<Benefits />} />
            <Route path="/become-a-member" element={<Membership />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <SubscribeModal open={sub} onClose={() => setSub(false)} />
    </div>
  )
}

export default function App() {
  return <BrowserRouter><Shell /></BrowserRouter>
}
