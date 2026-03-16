import { keyboardShortcuts } from '../data'

export function ShortcutsSection() {
  return (
    <section className="section reveal" id="shortcuts">
      <div className="section-header">
        <h2>Keyboard Shortcuts</h2>
        <p>Navigate Claude Code efficiently</p>
      </div>
      <div className="table-wrapper">
        <table className="commands-table">
          <thead>
            <tr>
              <th>Shortcut</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {keyboardShortcuts.map((s) => (
              <tr key={s.shortcut}>
                <td><code>{s.shortcut}</code></td>
                <td><span className="category-badge">{s.category}</span></td>
                <td>{s.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
