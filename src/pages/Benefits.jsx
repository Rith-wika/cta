import { Link } from 'react-router-dom'
import { PageHero, Page, Heading, Btn } from '../components/PageLayout'
import { Reveal, Stagger, Item } from '../components/Motion'
import { benefits } from '../data/site'

const tops = ['bg-marigold', 'bg-vermilion text-white', 'bg-leaf text-white', 'bg-ink text-cream', 'bg-sand', 'bg-marigold']

export default function Benefits() {
  return (
    <>
      <PageHero title={<>Why become a <em className="text-vermilion">member?</em></>} crumb="Member Benefits" parents={['Membership']} />
      <Page>
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12">
          <Reveal x={-20} y={0}><Heading kicker="Member Benefits">A membership that pays for itself</Heading></Reveal>
          <Reveal className="space-y-5 text-lg leading-8 text-muted">{benefits.intro.map((p, i) => <p key={i}>{p}</p>)}</Reveal>
        </div>

        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-16" gap={0.08}>
          {benefits.groups.map((g, i) => (
            <Item key={g.title} className="h-full">
              <div className="h-full rounded-[2rem] bg-white border border-ink/10 overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-500 flex flex-col">
                <div className={`${tops[i % tops.length]} px-6 py-5 flex items-center justify-between`}>
                  <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                  <span className="font-display text-3xl opacity-40">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="p-6">
                  {g.note && <p className="text-xs italic text-muted mb-3">{g.note}</p>}
                  <ul className="space-y-3">
                    {g.items.map((it) => <li key={it} className="flex gap-3 text-[15px] leading-6"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-vermilion shrink-0" />{it}</li>)}
                  </ul>
                </div>
              </div>
            </Item>
          ))}
        </Stagger>

        <Reveal className="mt-16 rounded-[2.5rem] bg-ink text-cream p-8 sm:p-14 grid md:grid-cols-[1.5fr_1fr] gap-8 items-center">
          <p className="font-display text-2xl sm:text-3xl leading-snug">{benefits.outro}</p>
          <div className="md:text-right"><Btn as={Link} to="/become-a-member" variant="accent">Click here to take a CTA membership</Btn></div>
        </Reveal>
      </Page>
    </>
  )
}
