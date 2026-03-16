import { tips } from '../data'

export function TipsSection() {
  return (
    <section className="section reveal" id="tips">
      <div className="section-header">
        <h2>Pro Tips</h2>
        <p>Master-level tips to get the most out of Claude Code</p>
      </div>
      <div className="tips-grid">
        {tips.map((tip, i) => (
          <div className={`tip-card reveal reveal-delay-${(i % 4) + 1}`} key={tip.title}>
            <h3>{tip.title}</h3>
            <p>{tip.tip}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
