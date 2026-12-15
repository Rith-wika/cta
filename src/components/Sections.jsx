import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, Stagger, Item } from './Motion'
import { Heading, Kicker, Rosette, Badge, Garland } from './Decor'
import { Btn } from './PageLayout'
import Marquee from './Marquee'
import { Pin, Play, Arrow } from './Icons'
import { mainSlides, diamond, platinum, gold, presidents, events } from '../data/site'
import { allSponsors } from '../data/allSponsors'

/* ───────── HERO: headline left, arch collage right ───────── */
export function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % mainSlides.length), 5000)
    return () => clearInterval(t)
  }, [])
  const a = mainSlides[i], b = mainSlides[(i + 1) % mainSlides.length]
  const word = { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }
  return (
    <section className="relative overflow-hidden paper">
      <div className="max-w-[1360px] mx-auto px-5 pt-10 pb-20 lg:pt-14 lg:pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div variants={word}><Kicker>Columbus, Ohio · Since 2009</Kicker></motion.div>
          <h1 className="font-display font-semibold text-[46px] sm:text-7xl xl:text-[92px] leading-[0.96] mt-5">
            <motion.span variants={word} className="block">Columbus</motion.span>
            <motion.span variants={word} className="block italic text-vermilion">Telangana</motion.span>
            <motion.span variants={word} className="block">Association</motion.span>
          </h1>
          <motion.p variants={word} className="te text-2xl sm:text-3xl mt-5 text-ink-2">కొలంబస్ తెలంగాణ అసోసియేషన్</motion.p>
          <motion.p variants={word} className="mt-6 max-w-[560px] text-[17px] leading-8 text-muted">
            CTA is a non-profit and an Ohio-based Organization, founded in 2009, with a small group of individuals and families. CTA has grown significantly in a short period and is now one of the biggest organizations in Ohio. Our signature event Telanganam is becoming more popular every year. We request you to become a member, enjoy the benefits, and support CTA.
          </motion.p>
          <motion.div variants={word} className="mt-8 flex flex-wrap gap-3">
            <Btn as={Link} to="/become-a-member">Become a Member</Btn>
            <Btn as={Link} to="/events" variant="ghost">Upcoming Events</Btn>
          </motion.div>
        </motion.div>

        {/* collage */}
        <div className="relative mx-auto w-full max-w-[520px] aspect-[4/5]">
          <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="absolute right-0 top-0 w-[82%] h-[88%] rounded-t-full overflow-hidden bg-ink shadow-[0_30px_60px_-20px_rgba(28,24,48,0.5)]">
            <AnimatePresence initial={false}>
              <motion.div key={a} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/img/${a})` }}
                initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }} />
            </AnimatePresence>
            <div className="absolute inset-0 rounded-t-full ring-8 ring-inset ring-white/20" />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.7 }}
            className="absolute left-0 bottom-[4%] w-[44%] aspect-square rounded-full overflow-hidden border-[6px] border-cream shadow-2xl animate-float">
            <AnimatePresence initial={false}>
              <motion.div key={b} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/img/${b})` }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }} />
            </AnimatePresence>
          </motion.div>
          <Badge className="absolute -right-2 bottom-[8%] w-[34%] aspect-square bg-marigold rounded-full" />
          <Rosette className="absolute -left-4 top-[6%] w-[22%] aspect-square" />
        </div>
      </div>
      <Garland />
    </section>
  )
}

/* ───────── SPONSORS directly under the hero (dark band with tickers) ───────── */
const Tier = ({ label, color, files, reverse }) => (
  <div className="grid lg:grid-cols-[180px_1fr] gap-4 lg:gap-8 items-center">
    <div className="flex items-center gap-3 text-cream">
      <span className={`w-3 h-3 rounded-full ${color}`} /><span className="font-display text-2xl">{label}</span>
    </div>
    {files.length > 2
      ? <Marquee items={files} reverse={reverse} tile="w-[170px] h-[92px] bg-white rounded-2xl p-3" />
      : <div className="flex gap-4">{files.map((f) => <div key={f} className="w-[170px] h-[92px] bg-white rounded-2xl p-3 flex items-center justify-center"><img src={`/sponsors/${f}`} alt="" className="max-h-full max-w-full object-contain" /></div>)}</div>}
  </div>
)

export function SponsorsBand() {
  return (
    <section className="bg-ink py-20 max-sm:py-14 relative overflow-hidden">
      <Rosette className="absolute -right-24 -top-24 w-80 h-80 opacity-10" />
      <div className="max-w-[1360px] mx-auto px-5 relative">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <Heading kicker="Our Sponsors" light>Powered by <em className="text-marigold">community</em> support</Heading>
          <Btn as={Link} to="/sponsors" variant="light">All sponsors</Btn>
        </div>
        <Stagger className="space-y-8" gap={0.2}>
          <Item><Tier label="Diamond Sponsors" color="bg-sky-300" files={diamond} /></Item>
          <Item><Tier label="Platinum Sponsors" color="bg-slate-300" files={platinum} reverse /></Item>
          <Item><Tier label="Gold Sponsors" color="bg-marigold" files={gold} /></Item>
        </Stagger>
      </div>
    </section>
  )
}

/* ───────── PRESIDENTS ───────── */
export function PresidentsSection() {
  return (
    <section className="py-24 max-sm:py-16">
      <div className="max-w-[1360px] mx-auto px-5 grid lg:grid-cols-[1fr_1.3fr] gap-14 items-center">
        <Reveal x={-30} y={0}>
          <Heading kicker="Leadership">Presidents</Heading>
          <p className="mt-6 text-lg text-muted max-w-[420px]">The people steering Columbus Telangana Association today.</p>
          <div className="mt-8"><Btn as={Link} to="/executive-committee" variant="ghost">Meet the committee</Btn></div>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-5 sm:gap-10" gap={0.25}>
          {presidents.map((p, k) => (
            <Item key={p.name} className={k === 1 ? 'mt-12 sm:mt-20' : ''}>
              <motion.figure whileHover={{ y: -10 }} className="group">
                <div className="relative aspect-[3/4] rounded-t-full overflow-hidden bg-sand">
                  <img src={p.img} alt={p.alt || p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]" />
                  <div className="absolute inset-0 rounded-t-full ring-[10px] ring-inset ring-cream/30" />
                </div>
                <figcaption className="mt-5 text-center">
                  <div className="font-display text-xl sm:text-2xl font-semibold">{p.name}</div>
                  <span className="inline-block mt-1 text-xs font-bold uppercase tracking-widest text-vermilion">President</span>
                </figcaption>
              </motion.figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ───────── UPCOMING / LATEST EVENT: poster-style rows below presidents ───────── */
function EventRow({ e, i }) {
  const [mon, day, year] = e.date.split(' ')
  return (
    <motion.article initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} className="group relative">
      <motion.div variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1 } } }} style={{ transformOrigin: 'left' }} className="h-px bg-ink/25" />
      <div className="grid md:grid-cols-[200px_1fr_300px] gap-6 md:gap-10 items-center py-10">
        <motion.div variants={{ hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.8 } } }} className="flex md:block items-baseline gap-4">
          <div className="font-display font-semibold text-[84px] sm:text-[110px] leading-none text-transparent [-webkit-text-stroke:2px_#1c1830] group-hover:text-marigold group-hover:[-webkit-text-stroke:2px_#f2a516] transition-all duration-500">{day}</div>
          <div className="font-bold uppercase tracking-[0.25em] text-sm"><span className="text-vermilion">{mon}</span> {year}</div>
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.15 } } }}>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-tight"><Link to={`/events/${e.slug}`} className="hover:text-vermilion transition-colors">{e.title}</Link></h3>
          <p className="flex items-start gap-2 text-sm text-muted mt-3"><Pin className="mt-1 text-vermilion shrink-0" />{e.location}</p>
          <p className="mt-4 text-muted leading-7 line-clamp-3 max-w-[560px]">{e.short}</p>
          <div className="mt-6"><Btn as={Link} to={`/events/${e.slug}`} variant="ghost">Event details</Btn></div>
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0, rotate: i % 2 ? 8 : -8, y: 60 }, show: { opacity: 1, rotate: i % 2 ? 3 : -3, y: 0, transition: { type: 'spring', stiffness: 60, damping: 14, delay: 0.2 } } }}
          whileHover={{ rotate: 0, scale: 1.04 }} className="order-first md:order-last">
          <Link to={`/events/${e.slug}`} className="block rounded-2xl overflow-hidden shadow-[0_24px_50px_-18px_rgba(28,24,48,0.5)] max-w-[300px] mx-auto md:max-w-none">
            <img src={e.img} alt={e.title} loading="lazy" className="w-full aspect-[4/5] object-cover object-top" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  )
}

export function EventsSection() {
  return (
    <section className="bg-sand py-24 max-sm:py-16 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <Heading kicker="What’s on">Upcoming or <em className="text-vermilion">Latest</em> Event</Heading>
          <Btn as={Link} to="/events" variant="primary">View all events</Btn>
        </div>
        {events.map((e, i) => <EventRow key={e.slug} e={e} i={i} />)}
        <div className="h-px bg-ink/25" />
      </div>
    </section>
  )
}

/* ───────── TELANGANAM video band ───────── */
export function VideoSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <section ref={ref} className="px-3 sm:px-5 py-12">
      <div className="relative max-w-[1360px] mx-auto rounded-[2.5rem] overflow-hidden min-h-[460px] flex items-center">
        <motion.div style={{ y, backgroundImage: 'url(/img/1.jpg)' }} className="absolute -inset-y-[14%] inset-x-0 bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-10 items-center w-full px-8 sm:px-16 py-16">
          <Reveal x={-30} y={0}>
            <Kicker light>Telanganam 2018</Kicker>
            <h2 className="font-display font-semibold text-5xl sm:text-7xl text-cream mt-4 leading-none">Telanganam</h2>
            <p className="mt-5 text-cream/80 tracking-[0.18em] uppercase text-sm max-w-[460px] leading-7">COLUMBUS TELANGANA ASSOCIATION BATHUKAMMA SAMBARALU</p>
          </Reveal>
          <div className="flex justify-center md:justify-end">
            <a href="https://www.youtube.com/watch?v=ipYT1b0gIW4" target="_blank" rel="noreferrer" aria-label="Play Telanganam 2018 video" className="relative w-32 h-32 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-marigold/50 animate-ping-slow" />
              <span className="absolute inset-3 rounded-full bg-marigold/40 animate-ping-slow [animation-delay:0.8s]" />
              <motion.span whileHover={{ scale: 1.12 }} className="relative w-24 h-24 rounded-full bg-marigold text-ink flex items-center justify-center text-5xl shadow-2xl"><Play className="text-ink" /></motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── ALL SPONSORS: two opposite tickers ───────── */
export function AllSponsors() {
  const half = Math.ceil(allSponsors.length / 2)
  const tile = 'w-[190px] h-[110px] bg-white border border-ink/10 rounded-2xl p-4 grayscale hover:grayscale-0 transition'
  return (
    <section className="py-24 max-sm:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 mb-12"><Heading kicker="Thank you" center>All Sponsors</Heading></div>
      <Marquee items={allSponsors.slice(0, half)} tile={tile} className="mb-4" />
      <Marquee items={allSponsors.slice(half)} tile={tile} reverse />
    </section>
  )
}
