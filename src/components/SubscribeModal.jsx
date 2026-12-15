import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Rosette } from './Decor'

export default function SubscribeModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const [ok, setOk] = useState(false)
  const inputRef = useRef(null)
  const close = () => { setOk(false); setEmail(''); setErr(''); onClose() }
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const k = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  // eslint-disable-next-line
  }, [open])
  const submit = (e) => {
    e.preventDefault()
    if (!email.trim()) return setErr('Please enter email address')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Please enter a real email address.')
    setErr(''); setOk(true) // no backend in this replica
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[1100] bg-ink/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.form role="dialog" aria-modal="true" aria-labelledby="sub-title" onSubmit={submit} onClick={(e) => e.stopPropagation()} initial={{ y: 40, scale: 0.94 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
            className="relative bg-cream w-full max-w-[460px] rounded-[2rem] p-8 overflow-hidden shadow-2xl">
            <Rosette className="absolute -right-10 -top-10 w-36 h-36 opacity-25" />
            <button type="button" onClick={close} aria-label="Close" className="absolute right-5 top-4 text-2xl text-muted hover:text-ink">&times;</button>
            <h3 id="sub-title" className="font-display text-3xl font-semibold relative">Enter your email adress</h3>
            <p className="text-muted text-sm mt-1 relative">Subscribe for latest updates and events.</p>
            <label className="block mt-6 text-sm font-medium" htmlFor="sub">Email <span className="text-vermilion">*</span></label>
            <input id="sub" ref={inputRef} type="email" autoComplete="email" aria-describedby="sub-err" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-full border border-ink/20 bg-white px-5 py-3 focus:outline-none focus:ring-2 focus:ring-marigold" />
            <p id="sub-err" role="alert" className="text-vermilion text-sm min-h-5 mt-1">{err}</p>
            {ok && <p role="status" className="text-sm bg-sand rounded-2xl p-3 mb-3">Thanks! This replica has no backend yet, so your email wasn’t saved.</p>}
            <div className="flex justify-end gap-3 mt-2">
              <button type="button" onClick={close} className="rounded-full px-5 py-2.5 text-sm font-medium hover:bg-sand">Cancel</button>
              <button type="submit" className="rounded-full bg-ink text-cream px-6 py-2.5 text-sm font-medium hover:bg-vermilion transition-colors">Subscribe</button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
