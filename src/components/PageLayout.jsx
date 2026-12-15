import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Rosette, Heading, Kicker } from './Decor'
import { Arrow } from './Icons'

export { Heading, Kicker }

/** Editorial page header: kicker + breadcrumb, huge display title, rosette & arches on the right. */
export function PageHero({ title, parents = [], crumb, lede }) {
  const trail = [...parents, crumb || title]
  return (
    <section className="relative overflow-hidden paper">
      <div className="max-w-[1360px] mx-auto px-5 pt-16 pb-14 sm:pt-24 sm:pb-20 relative">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">
          <Link to="/" className="hover:text-vermilion">Home</Link>
          {trail.map((t, i) => <span key={t} className="flex items-center gap-2"><span className="text-marigold">/</span><span className={i === trail.length - 1 ? 'text-ink' : ''}>{t}</span></span>)}
        </motion.nav>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-semibold text-[44px] sm:text-7xl lg:text-8xl leading-[0.98] mt-6 max-w-[900px]">{title}</motion.h1>
        {lede && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-[560px] text-lg text-muted">{lede}</motion.p>}
        <div aria-hidden className="hidden md:block absolute right-6 top-10 w-[320px] h-[300px]">
          <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, delay: 0.3 }} style={{ transformOrigin: 'bottom' }} className="absolute right-0 bottom-0 w-[190px] h-[260px] rounded-t-full bg-ink" />
          <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, delay: 0.5 }} style={{ transformOrigin: 'bottom' }} className="absolute right-[150px] bottom-0 w-[130px] h-[180px] rounded-t-full bg-marigold" />
          <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, delay: 0.7 }} style={{ transformOrigin: 'bottom' }} className="absolute right-[260px] bottom-0 w-[90px] h-[120px] rounded-t-full bg-vermilion" />
          <Rosette className="absolute right-[48px] top-[26px] w-[94px] h-[94px]" />
        </div>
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

/** Back-compat alias for older pages. */
export const SecTitle = ({ children, center }) => <Heading center={center}>{children}</Heading>
