import { useEffect, useState } from 'react'

/** Auto-advancing carousel. `perView` can be a number or a function of window width. */
export function useAutoIndex(count, perView, delay = 3000) {
  const max = Math.max(count - perView, 0)
  const [i, setI] = useState(0)
  useEffect(() => {
    if (max === 0) return
    const t = setInterval(() => setI((v) => (v >= max ? 0 : v + 1)), delay)
    return () => clearInterval(t)
  }, [max, delay])
  return Math.min(i, max)
}

export function useWidth() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1200 : window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

/** Sliding image carousel (one at a time for the hero, N at a time for sponsor strips). */
export function Slider({ items, perView = 1, delay = 3000, renderItem, className = '' }) {
  const i = useAutoIndex(items.length, perView, delay)
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${(i * 100) / perView}%)` }}>
        {items.map((it, k) => (
          <div key={k} className="shrink-0 h-full" style={{ width: `${100 / perView}%` }}>{renderItem(it, k)}</div>
        ))}
      </div>
    </div>
  )
}
