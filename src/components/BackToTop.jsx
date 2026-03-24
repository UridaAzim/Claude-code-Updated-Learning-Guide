import { useBackToTop } from '../hooks'

export function BackToTop() {
  const show = useBackToTop()

  return (
    <button
      className={`back-to-top ${show ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to top"
      aria-label="Back to top"
    >
      {'\u2191'}
    </button>
  )
}
