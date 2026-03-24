import { envVars, claudeIgnoreInfo } from '../data'

const categories = [...new Set(envVars.map(v => v.category))]

export function EnvironmentSection() {
  return (
    <section className="section reveal" id="environment">
      <div className="section-header">
        <h2>Environment & Configuration</h2>
        <p>Environment variables to configure Claude Code, and .claudeignore to control what Claude sees</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Environment Variables</h3>
        {categories.map(cat => (
          <div key={cat} style={{ marginBottom: '1.5rem' }}>
            <h4 className="subsection-title" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{cat}</h4>
            <div className="table-wrapper">
              <table className="commands-table">
                <thead>
                  <tr>
                    <th>Variable</th>
                    <th>Description</th>
                    <th>Required</th>
                  </tr>
                </thead>
                <tbody>
                  {envVars.filter(v => v.category === cat).map((v) => (
                    <tr key={v.name}>
                      <td><code>{v.name}</code></td>
                      <td>
                        {v.description}
                        {v.example && (
                          <div style={{ marginTop: '0.25rem' }}>
                            <code style={{ fontSize: '0.78rem', opacity: 0.75 }}>{v.example}</code>
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${v.required ? 'badge-required' : 'badge-optional'}`}>
                          {v.required ? 'Required' : 'Optional'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="subsection">
        <h3 className="subsection-title">.claudeignore</h3>
        <div className="card reveal" style={{ marginBottom: '1rem' }}>
          <p>{claudeIgnoreInfo.description}</p>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <strong>Syntax:</strong> {claudeIgnoreInfo.syntax}<br />
            <strong>Location:</strong> {claudeIgnoreInfo.location}
          </p>
        </div>

        <div className="cards-grid two-col" style={{ marginBottom: '1.5rem' }}>
          {claudeIgnoreInfo.benefits.map((b, i) => (
            <div className="card reveal" key={i}>
              <p>{b}</p>
            </div>
          ))}
        </div>

        <h4 className="subsection-title" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Common Patterns</h4>
        <div className="info-list" style={{ marginBottom: '1.5rem' }}>
          {claudeIgnoreInfo.commonPatterns.map((p, i) => (
            <div className="info-item reveal" key={i}><code>{p.split(' —')[0]}</code>{p.includes(' —') ? ' — ' + p.split(' —')[1] : ''}</div>
          ))}
        </div>

        <h4 className="subsection-title" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Example .claudeignore</h4>
        <div className="code-block">
          <pre>{claudeIgnoreInfo.exampleFile}</pre>
        </div>
      </div>
    </section>
  )
}
