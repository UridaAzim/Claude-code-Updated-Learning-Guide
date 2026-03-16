import { agentTypes } from '../data'

export function AgentsSection() {
  return (
    <section className="section reveal" id="agents">
      <div className="section-header">
        <h2>Sub-Agents</h2>
        <p>Autonomous agents launched for complex tasks — each with specific tools and capabilities</p>
      </div>
      <div className="agents-list">
        {agentTypes.map((agent) => (
          <div className="agent-card reveal" key={agent.name}>
            <h3>{agent.name}</h3>
            <p className="agent-desc">{agent.description}</p>
            <ul>
              {agent.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
