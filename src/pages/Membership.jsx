import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageHero, Page, Btn } from '../components/PageLayout'
import { Reveal } from '../components/Motion'
import { memberTypes } from '../data/site'

const input = 'w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-marigold focus:border-marigold transition'
const F = ({ label, name, req, type = 'text', span = '' }) => (
  <label className={`block ${span}`}>
    <span className="text-sm font-medium">{label}{req && <span className="text-vermilion"> *</span>}</span>
    <input name={name} type={type} required={req} className={`${input} mt-1`} />
  </label>
)
const parse = (t) => { const [n, p] = t.split(' -'); return { name: n.replace('Memebership', 'Membership'), price: p, raw: t } }

export default function Membership() {
  const [type, setType] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <>
      <PageHero title="Membership Form" parents={['Membership']} />
      <Page>
        <div className="grid lg:grid-cols-[380px_1fr] gap-10 items-start">
          <Reveal x={-20} y={0} className="lg:sticky lg:top-32">
            <h2 className="font-display text-2xl font-semibold mb-4">Select Member Type</h2>
            <div className="space-y-2.5">
              {memberTypes.map(parse).map((m) => (
                <motion.button key={m.raw} type="button" whileTap={{ scale: 0.98 }} onClick={() => setType(m.raw)}
                  className={`w-full flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${type === m.raw ? 'bg-ink text-cream border-ink shadow-xl' : 'bg-white border-ink/15 hover:border-ink'}`}>
                  <span className="font-medium">{m.name}</span>
                  <span className={`font-display text-2xl font-semibold ${type === m.raw ? 'text-marigold' : 'text-vermilion'}`}>{m.price}</span>
                </motion.button>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid sm:grid-cols-2 gap-5 bg-sand rounded-[2.5rem] p-6 sm:p-10">
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium">Member type <span className="text-vermilion">*</span></span>
                <select name="membershiptype" required value={type} onChange={(e) => setType(e.target.value)} className={`${input} mt-1`}>
                  <option value="" disabled>Select Member Type</option>
                  {memberTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <F label="First Name" name="firstname" req /><F label="Middle Name" name="middlename" />
              <F label="Last Name" name="lastname" req /><F label="Email" name="emailid" type="email" req />
              <F label="Mobile" name="mobile" type="tel" req /><F label="Spouse Name" name="spousename" />
              <F label="Spouse Mobile" name="spousemobile" type="tel" span="sm:col-span-2" />
              <F label="Address 1" name="address1" req span="sm:col-span-2" /><F label="Address 2" name="address2" span="sm:col-span-2" />
              <F label="City" name="city" req /><F label="State" name="state" req /><F label="Zip" name="zip" req />
              <div className="sm:col-span-2">
                <span className="text-sm font-medium">Payment mode</span>
                <div className="flex flex-wrap gap-3 mt-2">
                  {[['paypal', '/img/paypal.png'], ['cashapp', '/img/Capture_cashapp.JPG'], ['quickpay', '/img/quickpay.png']].map(([v, src], i) => (
                    <label key={v} className="cursor-pointer">
                      <input type="radio" name="paymentMode" value={v} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="flex items-center h-14 px-5 rounded-2xl bg-white border-2 border-transparent peer-checked:border-vermilion peer-focus-visible:ring-2 ring-marigold transition"><img src={src} alt={v} className="h-7 object-contain" /></span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-muted mt-2">Paypal charges will be added(2.9% +$0.30 transactionfee)</p>
              </div>
              <label className="sm:col-span-2 flex items-center gap-2 text-sm"><input type="checkbox" name="membership_subscribe" defaultChecked className="accent-vermilion w-4 h-4" /> Subscribe for Latest Updates and Events.</label>
              <div className="sm:col-span-2"><Btn type="submit">Submit</Btn></div>
              {sent && <p role="status" className="sm:col-span-2 text-sm bg-white rounded-2xl p-4 border-l-4 border-marigold">Thanks! This replica has no backend yet, so the form was not submitted and no payment was processed.</p>}
            </form>
          </Reveal>
        </div>
      </Page>
    </>
  )
}
