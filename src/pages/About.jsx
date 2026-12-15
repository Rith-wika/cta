import { motion } from 'framer-motion'
import { PageHero, Page, Heading } from '../components/PageLayout'
import { Words, Reveal } from '../components/Motion'
import { Rosette } from '../components/Decor'
import { vision, goals } from '../data/site'

export function Vision() {
  return (
    <>
      <PageHero title={<>Our Vision <em className="text-vermilion">&amp;</em> Mission</>} crumb="Our Vision & Mission" parents={['About']} />
      <section className="bg-ink text-cream relative overflow-hidden">
        <Rosette className="absolute -right-20 top-10 w-96 h-96 opacity-10" />
        <div className="max-w-[1100px] mx-auto px-5 py-24 max-sm:py-16 relative">
          <span className="font-display text-[160px] leading-[0.6] text-marigold block select-none">“</span>
          <h2 className="text-marigold text-xs font-bold uppercase tracking-[0.25em] mb-5">Our Vision</h2>
          <Words text={vision.vision} className="font-display text-3xl sm:text-5xl leading-[1.15] font-medium" />
        </div>
      </section>
      <section className="bg-marigold relative overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-5 py-24 max-sm:py-16">
          <h2 className="text-ink/70 text-xs font-bold uppercase tracking-[0.25em] mb-5">Our Mission</h2>
          <Words text={vision.mission} className="font-display text-2xl sm:text-4xl leading-[1.25] font-medium text-ink" />
        </div>
      </section>
    </>
  )
}

export function Goals() {
  return (
    <>
      <PageHero title="Our Goals" lede="What Columbus Telangana Association works toward, every year." parents={['About']} />
      <Page>
        <div className="grid md:grid-cols-2 gap-x-14">
          {goals.map((g, i) => (
            <Reveal key={i} delay={(i % 2) * 0.1}>
              <motion.div whileHover={{ x: 8 }} className="group flex gap-6 py-8 border-t border-ink/20">
                <span className="font-display text-6xl sm:text-7xl font-semibold leading-none text-transparent [-webkit-text-stroke:1.5px_#1c1830] group-hover:text-marigold group-hover:[-webkit-text-stroke:1.5px_#f2a516] transition-all duration-500 w-24 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-lg leading-8 pt-2">{g}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Page>
    </>
  )
}
