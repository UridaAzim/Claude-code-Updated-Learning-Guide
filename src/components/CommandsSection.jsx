import { useState } from 'react'
import { slashCommands } from '../data'

const categories = [...new Set(slashCommands.map(c => c.category))]

export function CommandsSection() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? slashCommands
    : slashCommands.filter(c => c.category === filter)

  return (
    <section className="section reveal" id="commands">
      <div className="section-header">
        <h2>Slash Commands</h2>
        <p>Type these directly in the Claude Code prompt</p>
      </div>
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
          onClick={() => setFilter('All')}
        >All</button>
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >{cat}</button>
        ))}
      </div>
      <div className="table-wrapper">
        <table className="commands-table">
          <thead>
            <tr>
              <th>Command</th>
              <th>Category</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((cmd) => (
              <tr key={cmd.command}>
                <td><code>{cmd.command}</code></td>
                <td><span className="category-badge">{cmd.category}</span></td>
                <td>{cmd.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
