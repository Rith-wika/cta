import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Rosette, Heading, Kicker } from './Decor'
import { Arrow } from './Icons'

export { Heading, Kicker }

const IMG = { telanganam: '/img/1.jpg', bathukamma: '/img/Bathukamma_image.jpg', community: '/img/background.jpg', collage: '/img/image-1.jpg' }
// hero background for each page (all from CTA events); the second entry is spare
const HERO_IMAGES = {
  '/vision-mission': [IMG.bathukamma, IMG.telanganam], '/goals': [IMG.community, IMG.bathukamma],
  '/executive-committee': [IMG.community, IMG.collage], '/advisory-board': [IMG.community, IMG.telanganam],
  '/board-of-trustees': [IMG.collage, IMG.community], '/past-presidents': [IMG.telanganam, IMG.community],
  '/member-benefits': [IMG.telanganam, IMG.bathukamma], '/become-a-member': [IMG.collage, IMG.telanganam],
  '/sponsors': [IMG.community, IMG.collage], '/events': [IMG.bathukamma, IMG.collage],
  '/donate': [IMG.telanganam, IMG.community], '/gallery': [IMG.collage, IMG.bathukamma], '/contact': [IMG.bathukamma, IMG.telanganam],
}

/** Full-bleed page hero: the image covers the whole section (parallax + slow zoom + dark gradient), title on top. */
export function PageHero({ title, parents = [], crumb, lede }) {
  const { pathname } = useLocation()
  const [main] = HERO_IMAGES[pathname] || (pathname.startsWith('/events/') ? [IMG.bathukamma] : [IMG.collage])
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const trail = [...parents, crumb || title]
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink isolate">
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <motion.div initial={{ scale: 1.3, opacity: 0 }} animate={{ scale: [1.1, 1.2, 1.1], opacity: 1 }}
          transition={{ scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' }, opacity: { duration: 1.2 } }}
          className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${main})` }} />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/25 max-md:from-ink/85 max-md:via-ink/70 max-md:to-ink/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      <Rosette className="absolute -right-16 -top-16 w-56 sm:w-72 aspect-square opacity-25 -z-10" />

      <div className="max-w-[1360px] mx-auto px-5 pt-20 pb-24 sm:pt-28 sm:pb-32 min-h-[340px] sm:min-h-[440px] flex flex-col justify-center">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cream/70">
          <Link to="/" className="hover:text-marigold transition-colors">Home</Link>
          {trail.map((t, i) => <span key={t} className="flex items-center gap-2"><span className="text-marigold">/</span><span className={i === trail.length - 1 ? 'text-cream' : ''}>{t}</span></span>)}
        </motion.nav>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display font-semibold text-[42px] sm:text-6xl xl:text-7xl leading-[1] mt-6 max-w-[900px] text-cream [&_em]:text-marigold">{title}</motion.h1>
        {lede && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 max-w-[540px] text-lg text-cream/85">{lede}</motion.p>}
      </div>
      <div className="garland relative" aria-hidden />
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

