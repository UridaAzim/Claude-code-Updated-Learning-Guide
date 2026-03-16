import { ideIntegration } from '../data'

export function IdeSection() {
  return (
    <section className="section reveal" id="ide">
      <div className="section-header">
        <h2>IDE Integration</h2>
        <p>{ideIntegration.description}</p>
      </div>
      <div className="cards-grid">
        {ideIntegration.ides.map((ide) => (
          <div className="card reveal" key={ide.name}>
            <h3>{ide.name}</h3>
            <ul>
              {ide.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
