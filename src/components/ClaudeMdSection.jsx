import { claudeMdDetails } from '../data'

export function ClaudeMdSection() {
  return (
    <section className="section reveal" id="claudemd">
      <div className="section-header">
        <h2>CLAUDE.md</h2>
        <p>{claudeMdDetails.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">File Locations (Priority Order)</h3>
        <div className="table-wrapper">
          <table className="commands-table">
            <thead>
              <tr>
                <th>Path</th>
                <th>Scope</th>
              </tr>
            </thead>
            <tbody>
              {claudeMdDetails.locations.map((loc) => (
                <tr key={loc.path}>
                  <td><code>{loc.path}</code></td>
                  <td>{loc.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">What to Include</h3>
        <div className="info-list">
          {claudeMdDetails.whatToInclude.map((item, i) => (
            <div className="info-item reveal" key={i}>{item}</div>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Example CLAUDE.md</h3>
        <div className="code-block">
          <pre>{claudeMdDetails.example}</pre>
        </div>
      </div>
    </section>
  )
}
