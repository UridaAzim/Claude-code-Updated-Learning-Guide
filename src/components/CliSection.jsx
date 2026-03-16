import { cliFlags } from '../data'

const categories = [...new Set(cliFlags.map(f => f.category))]

export function CliSection() {
  return (
    <section className="section reveal" id="cli">
      <div className="section-header">
        <h2>CLI Flags & Options</h2>
        <p>Command-line arguments to customize how Claude Code runs</p>
      </div>
      {categories.map(cat => (
        <div className="subsection" key={cat}>
          <h3 className="subsection-title">{cat}</h3>
          <div className="table-wrapper">
            <table className="commands-table">
              <thead>
                <tr>
                  <th>Command</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {cliFlags.filter(f => f.category === cat).map((f) => (
                  <tr key={f.flag}>
                    <td><code>{f.flag}</code></td>
                    <td>{f.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  )
}
