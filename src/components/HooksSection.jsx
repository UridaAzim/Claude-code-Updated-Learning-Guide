import { hooksInfo } from '../data'

export function HooksSection() {
  return (
    <section className="section reveal" id="hooks">
      <div className="section-header">
        <h2>Hooks</h2>
        <p>{hooksInfo.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Hook Types</h3>
        <div className="cards-grid two-col">
          {hooksInfo.types.map((hook) => (
            <div className="card reveal" key={hook.name}>
              <h3>{hook.name}</h3>
              <p>{hook.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Common Use Cases</h3>
        <div className="info-list">
          {hooksInfo.useCases.map((uc, i) => (
            <div className="info-item reveal" key={i}>{uc}</div>
          ))}
        </div>
      </div>

      <p className="config-note">{hooksInfo.configLocation}</p>
    </section>
  )
}
