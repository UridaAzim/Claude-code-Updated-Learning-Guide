import { memoryTypes, memoryDetails } from '../data'

export function MemorySection() {
  return (
    <section className="section reveal" id="memory">
      <div className="section-header">
        <h2>Memory System</h2>
        <p>Persistent, file-based memory that carries across conversations</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">How It Works</h3>
        <div className="info-list">
          {memoryDetails.map((d, i) => (
            <div className="info-item reveal" key={i}>{d}</div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Memory Types</h3>
        <div className="cards-grid">
          {memoryTypes.map((type) => (
            <div className="card reveal" key={type.name}>
              <h3>{type.name}</h3>
              <p>{type.description}</p>
              <div className="card-example">
                <strong>Example:</strong> {type.example}
              </div>
              <div className="card-when">
                <strong>When saved:</strong> {type.when}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
