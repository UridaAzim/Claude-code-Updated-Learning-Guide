import { getSearchableItems } from './searchUtils'

const allSearchItems = getSearchableItems()

export function SearchResults({ query }) {
  const results = allSearchItems.filter(item =>
    item.text.toLowerCase().includes(query.toLowerCase())
  )

  if (results.length === 0) {
    return (
      <div className="no-results">
        <h3>No results found</h3>
        <p>Try a different search term</p>
      </div>
    )
  }

  const grouped = {}
  results.forEach(r => {
    if (!grouped[r.section]) grouped[r.section] = []
    grouped[r.section].push(r)
  })

  return (
    <section className="section">
      {Object.entries(grouped).map(([section, items]) => (
        <div key={section} style={{ marginBottom: '2rem' }}>
          <h3 className="subsection-title">{section} ({items.length})</h3>
          <div className="skills-list">
            {items.map((item, i) => (
              <div className="skill-card" key={i}>
                <div className="skill-header">
                  {item.display.icon && <span style={{ fontSize: '1.3rem' }}>{item.display.icon}</span>}
                  <span className="skill-desc">{item.display.title}</span>
                  <span className="category-badge">{section}</span>
                </div>
                <p className="skill-details">{item.display.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
