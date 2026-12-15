import { Component } from 'react'

/** Catches render errors so a single broken page never blanks the whole site. */
export default class ErrorBoundary extends Component {
  state = { error: false }
  static getDerivedStateFromError() { return { error: true } }
  componentDidCatch(err, info) { if (import.meta.env.DEV) console.error(err, info) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <section role="alert" className="max-w-[640px] mx-auto px-5 py-28 text-center">
        <h1 className="font-display text-5xl font-semibold">Something went wrong</h1>
        <p className="mt-4 text-muted">Please reload the page. If the problem continues, email contact@ctaohio.org.</p>
        <button onClick={() => window.location.reload()} className="mt-8 rounded-full bg-ink text-cream px-7 py-3 font-bold hover:bg-vermilion transition-colors">Reload</button>
      </section>
    )
  }
}
