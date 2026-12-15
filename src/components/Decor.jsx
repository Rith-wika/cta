import { motion } from 'framer-motion'

/** Rotating eight-petal rosette (rangoli-inspired). */
export function Rosette({ className = '', color = '#f2a516', accent = '#d6452a' }) {
  return (
    <svg viewBox="0 0 100 100" className={`animate-spin-slow ${className}`} aria-hidden>
      {[...Array(8)].map((_, i) => (
        <ellipse key={i} cx="50" cy="22" rx="8" ry="20" fill={i % 2 ? accent : color} transform={`rotate(${i * 45} 50 50)`} opacity="0.95" />
      ))}
      <circle cx="50" cy="50" r="9" fill="#1c1830" />
      <circle cx="50" cy="50" r="4" fill={color} />
    </svg>
  )
}

/** Text ring ("Since 2009 • ...") that spins around a rosette. */
export function Badge({ text = 'Columbus Telangana Association • Since 2009 • ', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full animate-spin-slow" aria-hidden>
        <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text fontSize="14" fontWeight="700" fill="#1c1830" className="uppercase"><textPath href="#ring" textLength="484" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <Rosette className="absolute inset-[26%] w-[48%] h-[48%]" />
    </div>
  )
}

export const Garland = ({ className = '' }) => <div className={`garland ${className}`} aria-hidden />

/** Small label with a leading line, used above every heading. */
export const Kicker = ({ children, light = false, className = '' }) => (
  <span className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-marigold' : 'text-vermilion'} ${className}`}>
    <span className="w-8 h-px bg-current" />{children}
  </span>
)

/** Section heading: kicker + display title. */
export function Heading({ kicker, children, light = false, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center flex flex-col items-center' : ''} ${className}`}>
      {kicker && <Kicker light={light}>{kicker}</Kicker>}
      <motion.h2 initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }}
        className={`font-display font-semibold text-4xl sm:text-5xl leading-[1.05] mt-3 ${light ? 'text-cream' : 'text-ink'}`}>{children}</motion.h2>
    </div>
  )
}
