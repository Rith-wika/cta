import { motion } from 'framer-motion'
import { PageHero, Page } from '../components/PageLayout'
import { Reveal, Stagger, Item } from '../components/Motion'
import { sponsorTiers } from '../data/sponsorTiers'

const dot = { DIAMOND: 'bg-sky-400', PLATINUM: 'bg-slate-400', GOLD: 'bg-marigold', SILVER: 'bg-zinc-300', INDIVIDUAL: 'bg-vermilion' }
const ext = (h) => (h.startsWith('//') ? 'https:' + h : h)
const title = (t) => t.charAt(0) + t.slice(1).toLowerCase()

export default function Sponsors() {
  return (
    <>
      <PageHero title={<>Our <em className="text-vermilion">Sponsors</em></>} crumb="Sponsors" lede="The businesses and families who make every CTA event possible." />
      <Page>
        {sponsorTiers.map((t, n) => {
          const key = t.title.split(' ')[0]
          return (
            <div key={t.title} className={`grid lg:grid-cols-[240px_1fr] gap-8 ${n ? 'mt-16 pt-16 border-t border-ink/15' : ''}`}>
              <Reveal x={-20} y={0} className="lg:sticky lg:top-32 self-start">
                <span className={`inline-block w-4 h-4 rounded-full ${dot[key] || 'bg-ink'}`} />
                <h2 className="font-display text-3xl font-semibold mt-2 leading-tight">{title(t.title)}</h2>
                <p className="text-sm text-muted mt-1">{t.items.length} {t.items.length === 1 ? 'logo' : 'logos'}</p>
              </Reveal>
              <Stagger className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4" gap={0.05}>
                {t.items.map((s, i) => {
                  const link = /ctaohio\.org\/?$/.test(s.href) ? null : ext(s.href)
                  const tile = (
                    <motion.div whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} className="h-[150px] rounded-3xl bg-white border border-ink/10 p-5 flex items-center justify-center hover:shadow-xl transition-shadow">
                      <img src={s.img} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                    </motion.div>
                  )
                  return <Item key={i}>{link ? <a href={link} target="_blank" rel="noreferrer">{tile}</a> : tile}</Item>
                })}
              </Stagger>
            </div>
          )
        })}
      </Page>
    </>
  )
}
