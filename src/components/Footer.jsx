import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Youtube, Pin, Phone, Mail, ArrowUp } from './Icons'
import { Garland } from './Decor'
import { nav, social, contact } from '../data/site'

const explore = nav.flatMap((n) => (n.to ? [n] : n.children)).filter((n) => n.to !== '/')

export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <footer className="relative bg-ink text-cream/75 mt-0 overflow-hidden">
      <Garland />
      <div className="max-w-[1360px] mx-auto px-5 pt-20 pb-10">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <img src="/img/cta.png" alt="CTA" className="w-16 h-16 mb-6" />
            <h3 className="font-display text-3xl sm:text-4xl text-cream font-semibold leading-tight">Columbus <em className="text-marigold">Telangana</em> Association</h3>
            <p className="te text-xl text-cream/90 mt-1">కొలంబస్ తెలంగాణ అసోసియేషన్</p>
            <p className="mt-5 max-w-[440px] leading-7">{contact.why}</p>
          </div>

          <div>
            <h4 className="text-cream font-bold uppercase tracking-widest text-xs mb-5">Explore</h4>
            <ul className="grid grid-cols-1 gap-2.5 text-sm">
              {explore.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-marigold hover:pl-1.5 transition-all">{l.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-bold uppercase tracking-widest text-xs mb-5">Reach us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><Pin className="mt-1 text-marigold shrink-0" /><span><b className="text-cream block">Address</b>{contact.address}</span></li>
              <li className="flex gap-3"><Phone className="mt-1 text-marigold shrink-0" /><span><b className="text-cream block">Call Us On</b>{contact.phone}</span></li>
              <li className="flex gap-3"><Mail className="mt-1 text-marigold shrink-0" /><span><b className="text-cream block">Email at</b><a href={`mailto:${contact.email}`} className="hover:text-marigold">{contact.email}</a></span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-bold uppercase tracking-widest text-xs mb-5">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              {[[Facebook, social.facebook, 'Facebook'], [Twitter, social.twitter, 'Twitter'], [Youtube, social.youtube, 'Youtube Channel']].map(([I, h, l]) => (
                <motion.a key={l} whileHover={{ y: -4, rotate: -6 }} href={h} target="_blank" rel="noreferrer" aria-label={l}
                  className="w-11 h-11 rounded-full border border-cream/25 flex items-center justify-center text-lg hover:bg-marigold hover:text-ink hover:border-marigold transition-colors"><I /></motion.a>
              ))}
            </div>
            <a href={social.youtube} target="_blank" rel="noreferrer" className="inline-block text-sm text-marigold underline underline-offset-4 mb-3">Youtube Channel</a>
            {/* CTA channel uploads (playlist id = channel id with UC→UU); lazy so it never slows first paint */}
            <div className="relative w-full max-w-[300px] aspect-video rounded-2xl overflow-hidden border border-cream/15 bg-ink-2 mb-8">
              <iframe title="CTA Ohio YouTube channel – latest uploads" src="https://www.youtube-nocookie.com/embed/videoseries?list=UUMLZaWJoDZ2j96JUZMjyxaQ"
                loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 w-full h-full border-0" />
            </div>
            <h4 className="text-cream font-bold uppercase tracking-widest text-xs mb-3">Download Apps</h4>
            <div className="flex flex-col gap-3 items-start">
              <a target="_blank" rel="noreferrer" href="https://play.google.com/store/apps/developer?id=CTAOHIO"><img src="/img/google-play.png" width="140" height="42" alt="Get it on Google Play" className="rounded-lg hover:-translate-y-1 transition-transform" /></a>
              <a target="_blank" rel="noreferrer" href="https://itunes.apple.com/us/app/cta-ohio/id1462551792"><img src="/img/App-Store.png" width="140" height="42" alt="Download on the App Store" className="rounded-lg hover:-translate-y-1 transition-transform" /></a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-cream/10 flex flex-col md:flex-row justify-between gap-4 text-xs">
          <p>Columbus Telangana Association Copyrights &copy; 2019 All Rights Reserved. Developed by <a href="http://www.oxonsys.com/" className="text-marigold hover:underline">Oxon Systems LLC.</a></p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {['Legal', 'Sitemap', 'Privacy Policy', 'Terms & Condition'].map((l) => <li key={l}><a href="#" className="hover:text-marigold">{l}</a></li>)}
          </ul>
        </div>
      </div>

      <motion.button aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6 }} style={{ pointerEvents: show ? 'auto' : 'none' }}
        className="fixed bottom-5 right-5 w-12 h-12 rounded-full bg-marigold text-ink shadow-xl flex items-center justify-center z-40 hover:bg-vermilion hover:text-white transition-colors"><ArrowUp /></motion.button>
    </footer>
  )
}
