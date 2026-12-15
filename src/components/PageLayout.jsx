import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Rosette, Heading, Kicker } from './Decor'
import { Arrow } from './Icons'

export { Heading, Kicker }

const IMG = { telanganam: '/img/1.jpg', bathukamma: '/img/Bathukamma_image.jpg', community: '/img/background.jpg', collage: '/img/image-1.jpg' }
// main + small circle image for each page (all from CTA events)
const HERO_IMAGES = {
  '/vision-mission': [IMG.bathukamma, IMG.telanganam], '/goals': [IMG.community, IMG.bathukamma],
  '/executive-committee': [IMG.community, IMG.collage], '/advisory-board': [IMG.community, IMG.telanganam],
  '/board-of-trustees': [IMG.collage, IMG.community], '/past-presidents': [IMG.telanganam, IMG.community],
  '/member-benefits': [IMG.telanganam, IMG.bathukamma], '/become-a-member': [IMG.collage, IMG.telanganam],
  '/sponsors': [IMG.community, IMG.collage], '/events': [IMG.bathukamma, IMG.collage],
  '/donate': [IMG.telanganam, IMG.community], '/gallery': [IMG.collage, IMG.bathukamma], '/contact': [IMG.bathukamma, IMG.telanganam],
}

/** Animated image panel: scroll parallax + slow zoom + dark gradient (same treatment as the Telanganam band). */
function HeroImage({ main, small }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <div ref={ref} className="relative w-full max-w-[560px] lg:ml-auto">
      <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 40px)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 40px)' }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[230px] sm:h-[300px] lg:h-[340px] overflow-hidden rounded-[2.5rem] bg-ink shadow-[0_30px_60px_-20px_rgba(28,24,48,0.5)]">
        <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0">
          <motion.div animate={{ scale: [1.05, 1.18, 1.05] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${main})` }} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute -left-4 sm:-left-8 -bottom-6 w-24 sm:w-32 aspect-square rounded-full overflow-hidden border-[5px] border-cream shadow-2xl animate-float">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${small})` }} />
      </motion.div>
      <Rosette className="absolute -right-3 -top-5 w-16 sm:w-20 aspect-square" />
    </div>
  )
}

/** Editorial page header: kicker + breadcrumb, huge display title, animated image panel on the right. */
export function PageHero({ title, parents = [], crumb, lede }) {
  const { pathname } = useLocation()
  const [main, small] = HERO_IMAGES[pathname] || (pathname.startsWith('/events/') ? [IMG.bathukamma, IMG.telanganam] : [IMG.collage, IMG.community])
  const trail = [...parents, crumb || title]
  return (
    <section className="relative overflow-hidden paper">
      <div className="max-w-[1360px] mx-auto px-5 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-8 items-center">
        <div className="min-w-0">
          <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">
            <Link to="/" className="hover:text-vermilion">Home</Link>
            {trail.map((t, i) => <span key={t} className="flex items-center gap-2"><span className="text-marigold">/</span><span className={i === trail.length - 1 ? 'text-ink' : ''}>{t}</span></span>)}
          </motion.nav>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-semibold text-[42px] sm:text-6xl xl:text-7xl leading-[1] mt-6">{title}</motion.h1>
          {lede && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-[520px] text-lg text-muted">{lede}</motion.p>}
        </div>
        <HeroImage main={main} small={small} />
      </div>
      <div className="garland" aria-hidden />
    </section>
  )
}

export const Page = ({ children, narrow = false, className = '' }) => (
  <section className={`mx-auto px-5 py-20 max-sm:py-12 ${narrow ? 'max-w-[960px]' : 'max-w-[1360px]'} ${className}`}>{children}</section>
)

const variants = {
  primary: 'bg-ink text-cream hover:bg-vermilion',
  accent: 'bg-marigold text-ink hover:bg-ink hover:text-cream',
  ghost: 'border border-ink/30 text-ink hover:bg-ink hover:text-cream',
  light: 'border border-cream/40 text-cream hover:bg-cream hover:text-ink',
}
export const Btn = ({ as: C = 'button', variant = 'primary', arrow = true, className = '', children, ...p }) => (
  <C {...p} className={`group inline-flex items-center gap-2.5 rounded-full pl-6 pr-4 py-3 text-sm font-bold tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`}>
    {children}
    {arrow && <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform"><Arrow className="text-[15px]" /></span>}
  </C>
)

