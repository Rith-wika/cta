import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Fade/slide in when scrolled into view. */
export function Reveal({ children, className = '', delay = 0, y = 32, x = 0, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }}
       viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </M>
  )
}

/** Container that staggers its <Item> children. */
export function Stagger({ children, className = '', gap = 0.08 }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </motion.div>
  )
}
export const Item = ({ children, className = '' }) => (
  <motion.div className={className} variants={{ hidden: { opacity: 0, y: 28, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } } }}>
    {children}
  </motion.div>
)

export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

/** Word-by-word reveal for big statements. */
export function Words({ text, className = '', delay = 0 }) {
  return (
    <motion.p className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: delay } } }}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} className="inline-block mr-[0.28em]" variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>{w}</motion.span>
      ))}
    </motion.p>
  )
}
