import { taskManagementInfo } from '../data'

export function TaskManagementSection() {
  return (
    <section className="section reveal" id="tasks">
      <div className="section-header">
        <h2>Task Management</h2>
        <p>{taskManagementInfo.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Task Tools</h3>
        <div className="agents-list">
          {taskManagementInfo.tools.map((tool) => (
            <div className="agent-card reveal" key={tool.name}>
              <h3>{tool.name}</h3>
              <p className="agent-desc">{tool.description}</p>
              {tool.example && (
                <div className="card-example" style={{ marginTop: '0.75rem' }}>
                  <strong>Example:</strong>
                  <code>{tool.example}</code>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Task Lifecycle</h3>
        <div className="task-lifecycle">
          {taskManagementInfo.lifecycle.map((item, i) => (
            <div className="lifecycle-step reveal" key={item.status}>
              <div className="lifecycle-status">{item.status}</div>
              <div className="lifecycle-desc">{item.description}</div>
              {i < taskManagementInfo.lifecycle.length - 1 && (
                <div className="lifecycle-arrow">→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Use Cases</h3>
        <div className="info-list">
          {taskManagementInfo.useCases.map((uc, i) => (
            <div className="info-item reveal" key={i}>{uc}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
