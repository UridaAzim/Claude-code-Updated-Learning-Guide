import { permissionModes } from '../data'

export function PermissionsSection() {
  return (
    <section className="section reveal" id="permissions">
      <div className="section-header">
        <h2>Permission Modes</h2>
        <p>Control how much autonomy Claude Code has over your system</p>
      </div>
      <div className="cards-grid">
        {permissionModes.map((mode) => (
          <div className="card reveal" key={mode.name}>
            <h3>{mode.name}</h3>
            <p>{mode.description}</p>
            <ul>
              {mode.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
