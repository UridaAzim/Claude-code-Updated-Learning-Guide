import { useState } from 'react'

const links = [
  { href: '#tools', label: 'Tools' },
  { href: '#commands', label: 'Commands' },
  { href: '#skills', label: 'Skills' },
  { href: '#agents', label: 'Agents' },
  { href: '#tasks', label: 'Tasks' },
  { href: '#plan-mode', label: 'Plan Mode' },
  { href: '#worktrees', label: 'Worktrees' },
  { href: '#models', label: 'Models' },
  { href: '#memory', label: 'Memory' },
  { href: '#claudemd', label: 'CLAUDE.md' },
  { href: '#mcp', label: 'MCP' },
  { href: '#hooks', label: 'Hooks' },
  { href: '#cli', label: 'CLI' },
  { href: '#ide', label: 'IDE' },
  { href: '#config', label: 'Config' },
  { href: '#environment', label: 'Environment' },
  { href: '#permissions', label: 'Permissions' },
  { href: '#shortcuts', label: 'Shortcuts' },
  { href: '#workflows', label: 'Workflows' },
  { href: '#tips', label: 'Tips' },
]

export function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <a href="#" className="logo">
          Claude <span>Code</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? '\u2715' : '\u2630'}
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19'}
        </button>
      </div>
    </nav>
  )
}
