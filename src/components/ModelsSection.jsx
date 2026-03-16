import { models } from '../data'

export function ModelsSection() {
  return (
    <section className="section reveal" id="models">
      <div className="section-header">
        <h2>Available Models</h2>
        <p>Switch models with /model or --model flag based on your needs</p>
      </div>
      <div className="cards-grid">
        {models.map((model) => (
          <div className="card model-card reveal" key={model.id}>
            <h3>{model.name}</h3>
            <code className="model-id">{model.id}</code>
            <p>{model.description}</p>
            <div className="model-best">Best for: {model.best}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
