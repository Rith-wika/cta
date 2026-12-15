import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageHero, Page, Btn } from '../components/PageLayout'
import { Reveal, Stagger, Item } from '../components/Motion'
import { Pin, Clock, Calendar, Ticket } from '../components/Icons'
import { events } from '../data/site'

export function Events() {
  return (
    <>
      <PageHero title={<>All <em className="text-vermilion">Events</em></>} crumb="All Events" lede="Festivals, sports and community programs from CTA." />
      <Page>
        <Stagger className="grid md:grid-cols-2 gap-8" gap={0.2}>
          {events.map((e) => {
            const [mon, day] = e.date.split(' ')
            return (
              <Item key={e.slug}>
                <motion.article whileHover={{ y: -8 }} className="group relative rounded-[2.5rem] overflow-hidden bg-ink text-cream h-full flex flex-col">
                  <Link to={`/events/${e.slug}`} className="relative block aspect-[4/5] overflow-hidden">
                    <img src={e.img} alt={e.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-[1200ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <div className="absolute top-5 left-5 bg-marigold text-ink rounded-2xl px-4 py-2 text-center leading-none shadow-xl">
                      <div className="text-[11px] font-bold uppercase tracking-widest">{mon}</div><div className="font-display text-3xl font-semibold">{day}</div>
                    </div>
                  </Link>
                  <div className="p-7 -mt-16 relative flex-1 flex flex-col">
                    <h3 className="font-display text-3xl font-semibold leading-tight">{e.title}</h3>
                    <p className="mt-3 text-cream/75 leading-7 line-clamp-3">{e.short}</p>
                    <p className="mt-3 text-marigold font-medium">{e.dateLong}</p>
                    <div className="mt-6"><Btn as={Link} to={`/events/${e.slug}`} variant="accent">For Registration</Btn></div>
                  </div>
                </motion.article>
              </Item>
            )
          })}
        </Stagger>
      </Page>
    </>
  )
}

const Info = ({ icon: I, k, children }) => (
  <div className="flex gap-4 rounded-3xl bg-white border border-ink/10 p-5">
    <span className="w-11 h-11 rounded-full bg-marigold text-ink flex items-center justify-center shrink-0"><I /></span>
    <div><div className="text-xs font-bold uppercase tracking-widest text-vermilion">{k}</div><div className="mt-0.5 leading-6">{children}</div></div>
  </div>
)

export function EventDetail() {
  const { slug } = useParams()
  const e = events.find((x) => x.slug === slug)
  if (!e) return <Navigate to="/events" replace />
  return (
    <>
      <PageHero title={e.title} parents={['All Events']} crumb={e.title} />
      <Page>
        <div className="grid lg:grid-cols-[minmax(0,460px)_1fr] gap-12 items-start">
          <Reveal x={-40} y={0} className="lg:sticky lg:top-32">
            <div className="rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(28,24,48,0.5)] rotate-[-1.5deg] hover:rotate-0 transition-transform duration-500">
              <img src={e.img} alt={e.title} className="w-full" />
            </div>
          </Reveal>
          <Reveal x={40} y={0}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><Info icon={Pin} k="Location">{e.location}</Info></div>
              <Info icon={Calendar} k="Date">{e.dateLong}</Info>
              <Info icon={Clock} k="Time">{e.time}</Info>
              <div className="sm:col-span-2"><Info icon={Ticket} k="Registration">
                {e.regUrl ? <a href={e.regUrl} target="_blank" rel="noreferrer" className="text-vermilion underline underline-offset-4">Click here</a> : <span className="text-muted">Registration link coming soon</span>}
              </Info></div>
            </div>
            <div className="mt-10 space-y-5 text-lg leading-8 text-muted">
              {e.paras.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {e.highlights && (
              <div className="mt-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-vermilion mb-4">Event highlights</h3>
                <div className="flex flex-wrap gap-2.5">
                  {e.highlights.map((h, i) => <motion.span key={h} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    whileHover={{ y: -3 }} className="rounded-full bg-sand px-5 py-2.5 font-medium">{h}</motion.span>)}
                </div>
              </div>
            )}
            {e.after && <p className="mt-8 text-lg leading-8 font-display italic">{e.after}</p>}
            <div className="mt-10 flex flex-wrap gap-3">
              {e.regUrl && <Btn as="a" href={e.regUrl} target="_blank" rel="noreferrer" variant="accent">Register now</Btn>}
              <Btn as={Link} to="/events" variant="ghost">All events</Btn>
            </div>
          </Reveal>
        </div>
      </Page>
    </>
  )
}
