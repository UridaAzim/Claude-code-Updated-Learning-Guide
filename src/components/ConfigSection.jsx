import { configDetails } from '../data'

export function ConfigSection() {
  return (
    <section className="section reveal" id="config">
      <div className="section-header">
        <h2>Configuration</h2>
        <p>{configDetails.description}</p>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Directory Structure</h3>
        <div className="table-wrapper">
          <table className="commands-table">
            <thead>
              <tr>
                <th>Path</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              {configDetails.structure.map((item) => (
                <tr key={item.path}>
                  <td><code>{item.path}</code></td>
                  <td>{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="subsection">
        <h3 className="subsection-title">Settings Keys</h3>
        <div className="cards-grid two-col">
          {configDetails.settingsKeys.map((s) => (
            <div className="card reveal" key={s.key}>
              <h3><code>{s.key}</code></h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
