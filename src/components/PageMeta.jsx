import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { events } from '../data/site'

const SITE = 'Columbus Telangana Association'
const base = {
  '/': [`${SITE} (కొలంబస్ తెలంగాణ అసోసియేషన్)`, 'Columbus Telangana Association is a non-profit, Ohio-based organization founded in 2009 to preserve and celebrate Telangana culture. Become a member and support CTA.'],
  '/vision-mission': ['Our Vision & Mission', 'To help restore and build the identity, pride and self-respect of Telanganites, and to provide a platform for those who share the culture, heritage and values of Telangana.'],
  '/goals': ['Our Goals', 'The goals of Columbus Telangana Association: preserve culture, build community, support charity, youth programs and health camps.'],
  '/executive-committee': ['Executive Committee', 'Meet the Columbus Telangana Association executive committee and volunteer teams.'],
  '/advisory-board': ['Advisory Board', 'The Columbus Telangana Association advisory board.'],
  '/board-of-trustees': ['Board of Trustees', 'The Columbus Telangana Association board of trustees.'],
  '/past-presidents': ['Past Presidents', 'Every president who has led Columbus Telangana Association since 2009.'],
  '/member-benefits': ['Member Benefits', 'Member discounts on events, dental care, tuition, restaurants and groceries with a CTA membership.'],
  '/become-a-member': ['Membership Form', 'Join Columbus Telangana Association: choose a membership type and enjoy member benefits.'],
  '/sponsors': ['Sponsors', 'The Diamond, Platinum, Gold, Silver and individual sponsors who support Columbus Telangana Association.'],
  '/events': ['All Events', 'Upcoming and latest events from Columbus Telangana Association.'],
  '/donate': ['Donate', 'Support Columbus Telangana Association, a non-profit organization serving the Telangana community in Ohio.'],
  '/gallery': ['Gallery', 'Photos from Columbus Telangana Association events.'],
  '/contact': ['Contact', 'Contact Columbus Telangana Association: PO Box 903, Powell, OH 43065, contact@ctaohio.org.'],
  '/login': ['Member Login', 'Member login for Columbus Telangana Association.'],
}

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el) }
  el.setAttribute('content', content)
}

/** Updates <title> and description on every route change (SPA). */
export default function PageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const ev = path.startsWith('/events/') && events.find((e) => path === `/events/${e.slug}`)
    const [t, d] = ev ? [ev.title, `${ev.title} on ${ev.dateLong} at ${ev.location}.`] : base[path] || ['Page not found', 'This page could not be found.']
    const title = path === '/' ? t : `${t} | ${SITE}`
    document.title = title
    setMeta('description', d)
    setMeta('og:title', title, 'property')
    setMeta('og:description', d, 'property')
    document.head.querySelector('meta[name="robots"]')?.setAttribute('content', base[path] || ev ? 'index,follow' : 'noindex')
  }, [pathname])
  return null
}
