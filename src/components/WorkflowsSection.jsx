import { useState } from 'react'
import { workflows } from '../data'

function WorkflowCard({ workflow }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`card expandable ${open ? 'expanded' : ''}`} onClick={() => setOpen(!open)}>
      <div className="card-header-row">
        <div className="card-icon">{workflow.icon}</div>
        <div className="card-header-text">
          <h3>{workflow.name}</h3>
          <p>{workflow.description}</p>
        </div>
        <span className="expand-arrow">{open ? '▲' : '▼'}</span>
      </div>
      {open && (
        <div className="card-details">
          <div className="workflow-steps">
            {workflow.steps.map((s, i) => (
              <div className="workflow-step" key={i}>
                <div className="workflow-step-num">{i + 1}</div>
                <div className="workflow-step-content">
                  <strong>{s.step}</strong>
                  <p>{s.description}</p>
                  {s.example && <code className="workflow-example">{s.example}</code>}
                </div>
              </div>
            ))}
          </div>
          {workflow.tips && workflow.tips.length > 0 && (
            <div className="workflow-tips">
              <strong>Pro Tips:</strong>
              <ul>
                {workflow.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function WorkflowsSection() {
  return (
    <section className="section reveal" id="workflows">
      <div className="section-header">
        <h2>Common Workflows</h2>
        <p>End-to-end patterns for getting the most out of Claude Code in real projects</p>
      </div>
      <div className="cards-grid">
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.name} workflow={workflow} />
        ))}
      </div>
    </section>
  )
}
