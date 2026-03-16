import { mcpServers, mcpDescription } from '../data'

export function McpSection() {
  return (
    <section className="section reveal" id="mcp">
      <div className="section-header">
        <h2>MCP Servers</h2>
        <p>{mcpDescription}</p>
      </div>
      <div className="cards-grid">
        {mcpServers.map((server) => (
          <div className="card reveal" key={server.name}>
            <h3>{server.name}</h3>
            <p>{server.description}</p>
            <div className="tool-tags">
              {server.tools.map((tool, i) => (
                <span className="tool-tag" key={i}>{tool}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
