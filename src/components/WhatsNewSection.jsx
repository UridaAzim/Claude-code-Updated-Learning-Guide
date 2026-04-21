import { useState } from 'react'
import { whatsNew } from '../data'

const categoryConfig = {
  model:   { label: 'Model',   className: 'badge-model' },
  cli:     { label: 'CLI',     className: 'badge-cli' },
  product: { label: 'Product', className: 'badge-product' },
  feature: { label: 'Feature', className: 'badge-feature' },
}

const filters = ['all', 'model', 'cli', 'product', 'feature']

export function WhatsNewSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? whatsNew
    : whatsNew.filter(item => item.category === activeFilter)

  return (
    <section className="section reveal" id="whats-new">
      <div className="section-header">
        <h2>What's New</h2>
        <p>Latest updates across Claude models, Claude Code CLI, and new products</p>
      </div>

      <div className="timeline-filters">
        {filters.map(f => (
          <button
            key={f}
            className={`timeline-filter-btn ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f === 'all' ? 'All' : categoryConfig[f].label}
          </button>
        ))}
      </div>

      <div className="timeline">
        <div className="timeline-line" />
        {filtered.map((item, i) => {
          const cat = categoryConfig[item.category]
          return (
            <div
              key={i}
              className={`timeline-item reveal reveal-delay-${(i % 4) + 1} ${i % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <span className={`timeline-badge ${cat.className}`}>{cat.label}</span>
                  <span className="timeline-date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <ul className="timeline-highlights">
                  {item.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
