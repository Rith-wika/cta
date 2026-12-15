import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, social } from '../data/site'
import { Facebook, Twitter, Youtube, Chevron } from './Icons'

/* centre: pill menu with a gliding hover highlight */
function DesktopMenu() {
  const [hov, setHov] = useState(null)
  const [open, setOpen] = useState(null)
  const { pathname } = useLocation()
  return (
    <ul className="hidden lg:flex items-center gap-0 min-[1500px]:gap-1" onMouseLeave={() => { setHov(null); setOpen(null) }}>
      {nav.map((n) => {
        const active = n.to ? pathname === n.to : n.children.some((c) => c.to === pathname)
        const cls = `relative z-10 flex items-center gap-1 px-2 xl:px-2.5 min-[1500px]:px-3.5 py-2 rounded-full text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors duration-300 ${active ? 'text-cream' : 'text-ink'}`
        return (
          <li key={n.label} className="relative" onMouseEnter={() => { setHov(n.label); setOpen(n.children ? n.label : null) }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null) }}
            onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(null); e.currentTarget.querySelector('button')?.focus() } }}>
            {active && <motion.span layoutId="navactive" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            {hov === n.label && !active && <motion.span layoutId="navhover" className="absolute inset-0 rounded-full bg-sand" transition={{ type: 'spring', stiffness: 500, damping: 36 }} />}
            {n.to
              ? <NavLink to={n.to} end className={cls}>{n.label}</NavLink>
              : <button type="button" aria-haspopup="true" aria-expanded={open === n.label} onFocus={() => setOpen(n.label)} className={cls}>
                  {n.label}<Chevron className={`text-[8px] transition-transform ${open === n.label ? 'rotate-180' : ''}`} />
                </button>}
            <AnimatePresence>
              {n.children && open === n.label && (
                <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.18 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
                  <ul className="w-[230px] bg-white rounded-2xl p-2 shadow-[0_20px_50px_-12px_rgba(28,24,48,0.35)] border border-ink/10">
                    {n.children.map((c) => (
                      <li key={c.label}>
                        <Link to={c.to} onClick={() => setOpen(null)} className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-ink hover:bg-cream group">
                          {c.label}<span className="text-vermilion opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function MobileMenu({ open, onClose }) {
  const [sub, setSub] = useState(null)
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }}
          id="mobile-menu" className="lg:hidden mt-2 bg-white rounded-3xl border border-ink/10 shadow-2xl p-3 max-h-[75vh] overflow-y-auto">
          {nav.map((n) => (
            <div key={n.label}>
              {n.to ? (
                <NavLink to={n.to} end onClick={onClose} className={({ isActive }) => `block rounded-2xl px-4 py-3 font-medium ${isActive ? 'bg-ink text-cream' : 'text-ink'}`}>{n.label}</NavLink>
              ) : (
                <>
                  <button onClick={() => setSub(sub === n.label ? null : n.label)} className="w-full flex items-center justify-between rounded-2xl px-4 py-3 font-medium text-ink">
                    {n.label}<Chevron className={`text-[10px] transition-transform ${sub === n.label ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {sub === n.label && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        {n.children.map((c) => <Link key={c.label} to={c.to} onClick={onClose} className="block ml-4 pl-4 border-l-2 border-marigold py-2 text-muted hover:text-ink">{c.label}</Link>)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          ))}
          <img src="/img/logo-right.png" alt="" aria-hidden className="mt-3 mx-auto h-[70px] w-auto mix-blend-multiply" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Header({ onSubscribe }) {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState(null) // pathname the menu was opened on; it closes itself on navigation
  const mobile = openAt === pathname
  const setMobile = (v) => setOpenAt(v ? pathname : null)
  useEffect(() => {
    if (!mobile) return
    const k = (e) => e.key === 'Escape' && setOpenAt(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [mobile])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const soc = [[Facebook, social.facebook, 'Facebook'], [Twitter, social.twitter, 'Twitter'], [Youtube, social.youtube, 'YouTube']]

  return (
    <>
      {/* welcome ribbon (scrolls away) */}
      <div className="bg-ink text-cream/85">
        <div className="max-w-[1360px] mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[13px]">
          <p className="flex items-center gap-2 text-center sm:text-left"><span className="w-2 h-2 rounded-full bg-marigold animate-pulse shrink-0" />Welcome to Columbus Telangana Association <span className="te text-cream">(కొలంబస్ తెలంగాణ అసోసియేషన్)</span></p>
          <div className="flex items-center gap-4">
            {soc.map(([I, href, l]) => <a key={l} href={href} target="_blank" rel="noreferrer" aria-label={l} className="hover:text-marigold transition-colors"><I /></a>)}
            <button onClick={onSubscribe} className="rounded-full border border-cream/30 px-3 py-0.5 hover:bg-marigold hover:text-ink hover:border-marigold transition">Subscribe</button>
            <Link to="/login" className="font-bold text-marigold hover:text-cream transition">Member login</Link>
          </div>
        </div>
      </div>

      {/* the ONE navbar – floating glass pill: logo · menu · skyline */}
      <header className="sticky top-3 z-50 px-3 pt-3">
        <div className={`max-w-[1360px] mx-auto rounded-[2rem] lg:rounded-full border backdrop-blur-xl transition-all duration-300 ${scrolled ? 'bg-white/90 border-ink/10 shadow-[0_12px_40px_-12px_rgba(28,24,48,0.35)]' : 'bg-white/90 border-white/60 shadow-[0_4px_24px_-10px_rgba(28,24,48,0.2)]'}`}>
          <div className={`flex items-center justify-between gap-3 px-3 sm:px-4 lg:px-6 transition-all duration-300 ${scrolled ? 'h-[62px]' : 'h-[76px]'}`}>
            <Link to="/" aria-label="Columbus Telangana Association – home" className="min-w-0 shrink">
              <img src="/img/Round-CTA-Logo5.png" alt="Columbus Telangana Association" className={`mix-blend-multiply w-auto max-w-full transition-all duration-300 ${scrolled ? 'h-[32px] min-[400px]:h-[38px] sm:h-[40px]' : 'h-[34px] min-[400px]:h-[42px] sm:h-[50px] xl:h-[54px] min-[1500px]:h-[60px]'}`} />
            </Link>
            <nav aria-label="Main" className="min-w-0"><DesktopMenu /></nav>
            <img src="/img/logo-right.png" alt="" aria-hidden className={`hidden xl:block mix-blend-multiply self-end mr-3 w-auto shrink-0 transition-all duration-300 ${scrolled ? 'h-[46px] min-[1500px]:h-[50px]' : 'h-[54px] min-[1500px]:h-[66px]'}`} />
            <button onClick={() => setMobile(!mobile)} aria-label="Toggle navigation" aria-expanded={mobile} aria-controls="mobile-menu" className="lg:hidden shrink-0 w-11 h-11 rounded-full bg-ink flex flex-col items-center justify-center gap-1.5">
              <motion.span animate={{ rotate: mobile ? 45 : 0, y: mobile ? 4 : 0 }} className="w-5 h-0.5 bg-cream block" />
              <motion.span animate={{ rotate: mobile ? -45 : 0, y: mobile ? -4 : 0 }} className="w-5 h-0.5 bg-cream block" />
            </button>
          </div>
        </div>
        <div className="max-w-[1360px] mx-auto"><MobileMenu open={mobile} onClose={() => setMobile(false)} /></div>
      </header>
    </>
  )
}
