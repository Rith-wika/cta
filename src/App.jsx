import { Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import SubscribeModal from './components/SubscribeModal'
import ErrorBoundary from './components/ErrorBoundary'
import PageMeta from './components/PageMeta'
import { Rosette } from './components/Decor'
import { pageVariants } from './components/variants'
import Home from './pages/Home'

// every page except Home is its own chunk, loaded on demand
const named = (loader, key) => lazy(() => loader().then((m) => ({ default: m[key] })))
const Vision = named(() => import('./pages/About'), 'Vision')
const Goals = named(() => import('./pages/About'), 'Goals')
const Executive = named(() => import('./pages/Team'), 'Executive')
const Advisory = named(() => import('./pages/Team'), 'Advisory')
const Trustees = named(() => import('./pages/Team'), 'Trustees')
const PastPresidents = named(() => import('./pages/Team'), 'PastPresidents')
const Benefits = lazy(() => import('./pages/Benefits'))
const Membership = lazy(() => import('./pages/Membership'))
const Sponsors = lazy(() => import('./pages/Sponsors'))
const Events = named(() => import('./pages/Events'), 'Events')
const EventDetail = named(() => import('./pages/Events'), 'EventDetail')
const Contact = named(() => import('./pages/Misc'), 'Contact')
const Login = named(() => import('./pages/Misc'), 'Login')
const Donate = named(() => import('./pages/Misc'), 'Donate')
const Gallery = named(() => import('./pages/Misc'), 'Gallery')
const NotFound = named(() => import('./pages/Misc'), 'NotFound')

const Loading = () => (
  <div role="status" aria-live="polite" className="min-h-[50vh] flex items-center justify-center">
    <Rosette className="w-14 h-14" /><span className="sr-only">Loading…</span>
  </div>
)

/** Scroll to top on navigation and move focus to <main> for keyboard / screen-reader users. */
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

function Shell() {
  const location = useLocation()
  const [sub, setSub] = useState(false)
  return (
    <div className="font-sans overflow-x-clip bg-cream text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[2000] focus:rounded-full focus:bg-marigold focus:text-ink focus:px-5 focus:py-2.5 focus:font-bold">Skip to content</a>
      <PageMeta />
      <RouteEffects />
      <Header onSubscribe={() => setSub(true)} />
      <ErrorBoundary key={location.pathname}>
        <AnimatePresence mode="wait">
          <motion.main id="main" tabIndex={-1} key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit" className="outline-none">
            <Suspense fallback={<Loading />}>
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
            </Suspense>
          </motion.main>
        </AnimatePresence>
      </ErrorBoundary>
      <Footer />
      <SubscribeModal open={sub} onClose={() => setSub(false)} />
    </div>
  )
}

export default function App() {
  // MotionConfig honours the OS "reduce motion" setting for every animation
  return <MotionConfig reducedMotion="user"><BrowserRouter><Shell /></BrowserRouter></MotionConfig>
}
