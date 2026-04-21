import { tools } from '../data'
import { FlipCard } from './FlipCard'

const colors = ['purple', 'blue', 'pink', 'green', 'orange', 'cyan']

export function ToolsSection() {
  return (
    <section className="section reveal" id="tools">
      <div className="section-header">
        <h2>Built-in Tools</h2>
        <p>Flip any card to see detailed usage, parameters, and examples</p>
      </div>
      <div className="flip-grid">
        {tools.map((tool, i) => (
          <FlipCard
            key={tool.name}
            index={i}
            color={colors[i % colors.length]}
            height={320}
            front={
              <div className="tool-flip-front">
                <div className="tool-flip-icon">{tool.icon}</div>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>
            }
            back={
              <div className="tool-flip-back">
                <div className="tool-flip-back-header">
                  <span>{tool.icon}</span>
                  <h3>{tool.name}</h3>
                </div>
                <ul className="tool-flip-details">
                  {tool.details?.slice(0, 4).map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
                {tool.example && (
                  <code className="tool-flip-example">
                    <span className="flip-example-label">Example:</span>
                    {tool.example}
                  </code>
                )}
              </div>
            }
          />
        ))}
      </div>
    </section>
  )
}
