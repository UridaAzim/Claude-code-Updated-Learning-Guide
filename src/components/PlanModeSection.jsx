import { planModeInfo } from '../data'

export function PlanModeSection() {
  return (
    <section className="section reveal" id="plan-mode">
      <div className="section-header">
        <h2>Plan Mode</h2>
        <p>{planModeInfo.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">5-Phase Workflow</h3>
        <div className="agents-list">
          {planModeInfo.phases.map((p) => (
            <div className="agent-card reveal" key={p.phase}>
              <h3>{p.phase}</h3>
              <p className="agent-desc">{p.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Plan Mode Tools</h3>
        <div className="cards-grid two-col">
          {planModeInfo.tools.map((tool) => (
            <div className="card reveal" key={tool.name}>
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">When to Use Plan Mode</h3>
        <div className="info-list">
          {planModeInfo.whenToUse.map((w, i) => (
            <div className="info-item reveal" key={i}>{w}</div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Plan File Structure</h3>
        <div className="code-block">
          <pre>{planModeInfo.planFileStructure}</pre>
        </div>
      </div>
    </section>
  )
}
