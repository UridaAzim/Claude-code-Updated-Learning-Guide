import { allSearchItems } from './searchUtils'

export function SearchBar({ query, setQuery }) {
  const count = query.trim()
    ? allSearchItems.filter(item =>
        item.text.toLowerCase().includes(query.toLowerCase())
      ).length
    : null

  return (
    <div className="search-section">
      <div className="search-wrapper">
        <span className="search-icon">{'\uD83D\uDD0D'}</span>
        <input
          className="search-input"
          type="text"
          aria-label="Search tools, commands, skills, agents, tips"
          placeholder="Search tools, commands, skills, agents, tips..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      {count !== null && (
        <div className="search-results-count">
          {count} result{count !== 1 ? 's' : ''} found
        </div>
      )}
    </div>
  )
}
