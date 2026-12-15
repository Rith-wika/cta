import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero, Page, Btn } from '../components/PageLayout'
import { Reveal, Stagger, Item } from '../components/Motion'
import { Rosette } from '../components/Decor'
import { Pin, Mail, Phone } from '../components/Icons'
import { contact, galleryImages, smugmug } from '../data/site'

const input = 'w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-marigold focus:border-marigold transition'

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <PageHero title={<>Let’s <em className="text-vermilion">talk</em></>} crumb="Contact" />
      <Page>
        <div className="grid lg:grid-cols-2 rounded-[2.5rem] overflow-hidden border border-ink/10 shadow-2xl">
          <Reveal x={-30} y={0} className="bg-ink text-cream p-8 sm:p-14 relative overflow-hidden">
            <Rosette className="absolute -left-16 -bottom-16 w-72 h-72 opacity-10" />
            <div className="relative">
              <span className="text-marigold text-xs font-bold uppercase tracking-[0.22em]">Why Us?</span>
              <p className="font-display text-2xl sm:text-3xl leading-snug mt-4">{contact.why}</p>
              <h3 className="text-marigold text-xs font-bold uppercase tracking-[0.22em] mt-12 mb-5">Our Location</h3>
              <ul className="space-y-5">
                {[[Pin, contact.address], [Mail, 'Email: ' + contact.email], [Phone, contact.phone]].map(([I, t]) => (
                  <motion.li whileHover={{ x: 8 }} key={t} className="flex items-center gap-4"><span className="w-11 h-11 rounded-full bg-marigold text-ink flex items-center justify-center shrink-0"><I /></span>{t}</motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal x={30} y={0} className="p-8 sm:p-14 bg-cream">
            <h2 className="font-display text-3xl font-semibold mb-6">Contact US</h2>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
              <input className={input} name="name" placeholder="Name" required />
              <input className={input} name="email" type="email" placeholder="Email" required />
              <textarea className={input} name="comments" rows="5" placeholder="Comment" required />
              <Btn type="submit">Send</Btn>
              {sent && <p role="status" className="text-sm bg-sand rounded-2xl p-4 border-l-4 border-marigold">Thanks! This replica has no backend yet, so your message was not sent. Please email {contact.email}.</p>}
            </form>
          </Reveal>
        </div>
      </Page>
    </>
  )
}

export function Login() {
  const [note, setNote] = useState(false)
  return (
    <section className="paper min-h-[70vh] flex items-center justify-center px-5 py-20 relative overflow-hidden">
      <Rosette className="absolute -left-24 top-10 w-80 h-80 opacity-15" />
      <Rosette className="absolute -right-24 bottom-0 w-96 h-96 opacity-15" />
      <Reveal className="relative w-full max-w-[460px] bg-white rounded-[2.5rem] border border-ink/10 shadow-2xl p-8 sm:p-10">
        <img src="/img/Round-CTA-Logo4.png" alt="CTA" className="w-20 mx-auto" />
        <h1 className="font-display text-4xl font-semibold text-center mt-4 mb-6">Login</h1>
        <form onSubmit={(e) => { e.preventDefault(); setNote(true) }} className="space-y-4">
          <input className={input} type="email" placeholder="Email" autoComplete="username" required />
          <input className={input} type="password" placeholder="Password" autoComplete="current-password" required />
          <Btn type="submit" className="w-full justify-between">Login Now</Btn>
          {note && <p role="status" className="text-sm bg-sand rounded-2xl p-3 border-l-4 border-marigold">Member login needs the CTA backend, which isn’t part of this replica yet.</p>}
        </form>
        <div className="flex justify-between mt-6 text-sm font-medium">
          <Link to="/become-a-member" className="text-vermilion hover:underline">New User Signup</Link>
          <span className="text-muted">Forgot Password?</span>
        </div>
      </Reveal>
    </section>
  )
}

export function Donate() {
  const cards = [['Become a member', '/become-a-member', 'Join CTA and enjoy member benefits.', 'bg-marigold'], ['Sponsor an event', '/sponsors', 'See who already supports CTA.', 'bg-leaf text-white'], ['Get in touch', '/contact', 'Ask how you can help: ' + contact.email, 'bg-vermilion text-white']]
  return (
    <>
      <PageHero title={<>Support <em className="text-vermilion">CTA</em></>} crumb="Donate Now" parents={['Donate']} />
      <Page narrow>
        <Reveal className="text-center">
          <p className="font-display text-2xl sm:text-4xl leading-snug">{contact.why}</p>
          <p className="mt-6 text-lg text-muted max-w-[640px] mx-auto">CTA is a non-profit organization, and donations to CTA should be eligible for tax benefit. Your support helps us organize more cultural events, celebrate Telangana festivals and run charity and community service programs.</p>
        </Reveal>
        <Stagger className="grid sm:grid-cols-3 gap-5 mt-14" gap={0.12}>
          {cards.map(([t, to, d, c]) => (
            <Item key={t} className="h-full"><Link to={to} className={`group block h-full rounded-[2rem] p-7 ${c} hover:-translate-y-2 hover:rotate-1 transition duration-300`}>
              <h3 className="font-display text-2xl font-semibold">{t}</h3><p className="mt-2 text-sm opacity-90">{d}</p>
              <span className="mt-6 inline-block text-2xl group-hover:translate-x-2 transition-transform">→</span></Link></Item>
          ))}
        </Stagger>
      </Page>
    </>
  )
}

export function Gallery() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  return (
    <>
      <PageHero title="Gallery" lede="Moments from CTA events." />
      <Page>
        <div className="columns-1 min-[520px]:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {galleryImages.map((src, i) => (
            <motion.button key={src} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 3) * 0.1 }}
              onClick={() => setOpen(src)} aria-label="Open photo" className="group block w-full overflow-hidden rounded-3xl break-inside-avoid relative">
              <img src={src} alt="" loading="lazy" className="w-full group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors" />
            </motion.button>
          ))}
        </div>
        <Reveal className="text-center mt-12">
          <p className="mb-5 text-muted">Full photo albums from all CTA events are hosted on SmugMug.</p>
          <Btn as="a" href={smugmug} target="_blank" rel="noreferrer">View full albums</Btn>
        </Reveal>
      </Page>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[1100] bg-ink/90 flex items-center justify-center p-4 cursor-zoom-out" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setOpen(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close photo" className="absolute top-4 right-5 text-cream text-4xl leading-none">&times;</button>
            <motion.img src={open} alt="" className="max-h-[90vh] max-w-full object-contain rounded-2xl" initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function NotFound() {
  return (
    <section className="paper py-28 text-center px-5">
      <div className="font-display text-[140px] font-semibold leading-none text-transparent [-webkit-text-stroke:3px_#1c1830]">404</div>
      <p className="text-xl my-4">Page not found</p>
      <Btn as={Link} to="/">Back to Home</Btn>
    </section>
  )
}
