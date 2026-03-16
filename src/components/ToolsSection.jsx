import { tools } from '../data'
import { ExpandableCard } from './ExpandableCard'

export function ToolsSection() {
  return (
    <section className="section reveal" id="tools">
      <div className="section-header">
        <h2>Built-in Tools</h2>
        <p>Click any tool to see detailed parameters, usage, and examples</p>
      </div>
      <div className="cards-grid">
        {tools.map((tool, i) => (
          <div className={`reveal reveal-delay-${(i % 4) + 1}`} key={tool.name}>
            <ExpandableCard {...tool} />
          </div>
        ))}
      </div>
    </section>
  )
}
