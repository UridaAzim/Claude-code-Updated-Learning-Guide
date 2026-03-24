import { worktreesInfo } from '../data'

export function WorktreesSection() {
  return (
    <section className="section reveal" id="worktrees">
      <div className="section-header">
        <h2>Git Worktrees</h2>
        <p>{worktreesInfo.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Worktree Tools</h3>
        <div className="cards-grid two-col">
          {worktreesInfo.tools.map((tool) => (
            <div className="card reveal" key={tool.name}>
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Use Cases</h3>
        <div className="info-list">
          {worktreesInfo.useCases.map((uc, i) => (
            <div className="info-item reveal" key={i}>{uc}</div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Agent Isolation Mode</h3>
        <div className="card reveal">
          <p>{worktreesInfo.agentIsolation}</p>
          <div className="card-example" style={{ marginTop: '0.75rem' }}>
            <strong>Example:</strong>
            <code>{'Agent subagent_type="general-purpose" isolation="worktree" prompt="Refactor the auth module"'}</code>
          </div>
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Workflow</h3>
        <div className="info-list">
          {worktreesInfo.workflow.map((step, i) => (
            <div className="info-item reveal" key={i}>
              <strong>{i + 1}.</strong> {step}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
