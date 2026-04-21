import { agentTypes } from '../data'
import { FlipCard } from './FlipCard'

const agentColors = ['purple', 'blue', 'green', 'cyan', 'orange']
const agentIcons = ['\uD83E\uDD16', '\uD83D\uDD0D', '\uD83D\uDCCB', '\uD83D\uDCDA', '\uD83D\uDEE1\uFE0F']

export function AgentsSection() {
  return (
    <section className="section reveal" id="agents">
      <div className="section-header">
        <h2>Sub-Agents</h2>
        <p>Autonomous agents launched for complex tasks — flip to see their tools and capabilities</p>
      </div>
      <div className="flip-grid flip-grid-lg">
        {agentTypes.map((agent, i) => (
          <FlipCard
            key={agent.name}
            index={i}
            color={agentColors[i % agentColors.length]}
            height={340}
            front={
              <div className="agent-flip-front">
                <div className="agent-flip-icon">{agentIcons[i] || '\uD83E\uDD16'}</div>
                <h3>{agent.name}</h3>
                <p>{agent.description}</p>
                <div className="agent-flip-badge">
                  {agent.details.length} capabilities
                </div>
              </div>
            }
            back={
              <div className="agent-flip-back">
                <div className="agent-flip-back-header">
                  <span>{agentIcons[i]}</span>
                  <h3>{agent.name}</h3>
                </div>
                <ul className="agent-flip-details">
                  {agent.details.slice(0, 5).map((d, j) => (
                    <li key={j} style={{ '--step-index': j }}>{d}</li>
                  ))}
                </ul>
              </div>
            }
          />
        ))}
      </div>
    </section>
  )
}
