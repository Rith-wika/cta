import { motion } from 'framer-motion'
import { PageHero, Page } from '../components/PageLayout'
import { Stagger, Item, Reveal } from '../components/Motion'
import { executive, advisory, trustees, past } from '../data/people'

const placeholder = (src) => /CTAlogo|ctalogo|user\.png/i.test(src)

function Arch({ m }) {
  return (
    <Item>
      <motion.div whileHover={{ y: -8 }} className="group text-center">
        <div className="relative aspect-[4/5] rounded-t-full overflow-hidden bg-sand">
          <img src={m.img} alt={m.name} loading="lazy" className={`w-full h-full ${placeholder(m.img) ? 'object-contain p-10 opacity-70' : 'object-cover object-top'} origin-top group-hover:scale-105 transition-transform duration-1000`} />
          <div className="absolute inset-0 rounded-t-full ring-[8px] ring-inset ring-cream/30 group-hover:ring-marigold/60 transition-all duration-500" />
        </div>
        <h6 className="font-display text-lg font-semibold mt-4 leading-tight">{m.name}</h6>
        <span className="inline-block mt-1.5 rounded-full bg-sand group-hover:bg-ink group-hover:text-cream transition-colors px-3 py-0.5 text-xs font-bold text-vermilion">{m.role}</span>
      </motion.div>
    </Item>
  )
}

const Grid = ({ members }) => (
  <Stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10" gap={0.06}>
    {members.map((m, i) => <Arch key={i} m={m} />)}
  </Stagger>
)

function TeamPage({ title, sections, grouped, lede }) {
  return (
    <>
      <PageHero title={title} parents={['Leadership']} lede={lede} />
      <Page>
        {sections.map((s, i) => (
          <div key={i} className={`grid ${grouped ? 'lg:grid-cols-[260px_1fr]' : ''} gap-8 lg:gap-14 ${i ? 'mt-16 pt-16 border-t border-ink/15' : ''}`}>
            {grouped && (
              <Reveal x={-20} y={0} className="lg:sticky lg:top-32 self-start">
                <span className="text-xs font-bold tracking-[0.2em] text-vermilion">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="font-display text-3xl font-semibold leading-tight mt-1">{s.title}</h2>
                <p className="text-sm text-muted mt-2">{s.members.length} {s.members.length === 1 ? 'member' : 'members'}</p>
              </Reveal>
            )}
            <Grid members={s.members} />
          </div>
        ))}
      </Page>
    </>
  )
}

export const Executive = () => <TeamPage title="Executive Committee" sections={executive} grouped />
export const Advisory = () => <TeamPage title="Advisory Board" sections={advisory} />
export const Trustees = () => <TeamPage title="Board of Trustees" sections={trustees} />

export function PastPresidents() {
  const list = past[0].members
  return (
    <>
      <PageHero title="Past Presidents" parents={['Leadership']} lede="Every president who has led CTA since 2009." />
      <Page narrow>
        <div className="relative">
          <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} style={{ transformOrigin: 'top' }}
            className="absolute left-[18px] sm:left-5 md:left-1/2 top-0 bottom-0 w-px bg-ink/25" />
          {list.map((m, i) => {
            const year = m.year
            const right = i % 2 === 0
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }}
                className={`relative pl-11 sm:pl-14 md:pl-0 md:w-1/2 -mt-0 mb-6 md:mb-[-20px] ${right ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
                <span className={`absolute top-6 left-[14px] md:left-auto ${right ? 'md:-left-[7px]' : 'md:-right-[7px]'} w-3.5 h-3.5 rounded-full bg-marigold ring-4 ring-cream`} />
                <div className={`group flex items-center gap-3 sm:gap-5 bg-white rounded-3xl p-3 sm:p-4 border border-ink/10 hover:shadow-xl hover:-translate-y-1 transition ${right ? '' : 'md:flex-row-reverse'}`}>
                  <img src={m.img} alt={m.name} loading="lazy" className="w-20 h-24 sm:w-24 sm:h-28 rounded-t-full object-cover object-top shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display text-3xl sm:text-4xl font-semibold text-vermilion leading-none">{year}</div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold mt-2 break-words">{m.name}</h3>
                    <span className="text-xs font-bold uppercase tracking-widest text-muted">President</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Page>
    </>
  )
}
