/** Endless logo ticker. Duplicates content so the -50% translate loops seamlessly. */
export default function Marquee({ items, reverse = false, className = '', tile = '' }) {
  const base = items.length < 6 ? [...items, ...items, ...items] : items
  const row = [...base, ...base]
  return (
    <div className={`overflow-hidden marquee-pause [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div className={`flex w-max gap-4 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {row.map((src, i) => (
          <div key={i} className={`shrink-0 flex items-center justify-center ${tile}`}>
            <img src={`/sponsors/${src}`} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
        ))}
      </div>
    </div>
  )
}
