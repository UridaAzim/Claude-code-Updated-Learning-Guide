import { useState } from 'react'

export function ExpandableCard({ icon, name, description, details, example }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`card expandable ${open ? 'expanded' : ''}`} onClick={() => setOpen(!open)}>
      <div className="card-header-row">
        {icon && <div className="card-icon">{icon}</div>}
        <div className="card-header-text">
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
        <span className="expand-arrow">{open ? '\u25B2' : '\u25BC'}</span>
      </div>
      {open && (
        <div className="card-details">
          {details && (
            <ul>
              {details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          )}
          {example && (
            <div className="card-example">
              <strong>Example:</strong>
              <code>{example}</code>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
