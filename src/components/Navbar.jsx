import { useState, useEffect, useRef } from 'react'

const navGroups = [
  {
    label: "What's New",
    href: '#whats-new',
    single: true,
  },
  {
    label: 'Core',
    icon: '\u2666',
    items: [
      { href: '#tools', label: 'Tools', desc: '30 built-in tools', icon: '\uD83D\uDEE0\uFE0F' },
      { href: '#commands', label: 'Commands', desc: 'Slash commands', icon: '\u2318' },
      { href: '#skills', label: 'Skills', desc: 'Reusable skill system', icon: '\u26A1' },
      { href: '#agents', label: 'Agents', desc: 'Sub-agent types', icon: '\uD83E\uDD16' },
    ],
  },
  {
    label: 'Workflow',
    icon: '\u21BB',
    items: [
      { href: '#tasks', label: 'Tasks', desc: 'Task management', icon: '\u2611\uFE0F' },
      { href: '#plan-mode', label: 'Plan Mode', desc: 'Architect first', icon: '\uD83D\uDCCB' },
      { href: '#worktrees', label: 'Worktrees', desc: 'Isolated branches', icon: '\uD83C\uDF33' },
      { href: '#workflows', label: 'Workflows', desc: 'Common patterns', icon: '\uD83D\uDD04' },
    ],
  },
  {
    label: 'System',
    icon: '\u2699\uFE0F',
    items: [
      { href: '#models', label: 'Models', desc: 'Available models', icon: '\uD83E\uDDE0' },
      { href: '#memory', label: 'Memory', desc: 'Persistent memory', icon: '\uD83D\uDCBE' },
      { href: '#claudemd', label: 'CLAUDE.md', desc: 'Project config', icon: '\uD83D\uDCC4' },
      { href: '#mcp', label: 'MCP', desc: 'Server protocol', icon: '\uD83D\uDD0C' },
      { href: '#hooks', label: 'Hooks', desc: 'Event automation', icon: '\uD83C\uDF8F' },
    ],
  },
  {
    label: 'Setup',
    icon: '\u2692\uFE0F',
    items: [
      { href: '#cli', label: 'CLI', desc: 'Flags & options', icon: '>' },
      { href: '#ide', label: 'IDE', desc: 'Editor integration', icon: '\uD83D\uDCBB' },
      { href: '#config', label: 'Config', desc: 'Settings', icon: '\u2699\uFE0F' },
      { href: '#environment', label: 'Environment', desc: 'Env variables', icon: '\uD83C\uDF0D' },
      { href: '#permissions', label: 'Permissions', desc: 'Access control', icon: '\uD83D\uDD12' },
      { href: '#shortcuts', label: 'Shortcuts', desc: 'Keyboard shortcuts', icon: '\u2328\uFE0F' },
      { href: '#tips', label: 'Tips', desc: 'Pro tips', icon: '\uD83D\uDCA1' },
    ],
  },
]

export function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const closeAll = () => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} ref={navRef}>
      <div className="navbar-content">
        <a href="#" className="logo" onClick={closeAll}>
          <span className="logo-icon">
            <span className="logo-icon-bracket">{'>'}</span>
            <span className="logo-icon-cursor">_</span>
          </span>
          <span className="logo-text">Claude <span>Code</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => { setMenuOpen(!menuOpen); setOpenDropdown(null) }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}>
            <span /><span /><span />
          </span>
        </button>

        <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          {navGroups.map((group) => (
            group.single ? (
              <a
                key={group.href}
                href={group.href}
                className="nav-link-single nav-whats-new"
                onClick={closeAll}
              >
                <span className="nav-new-dot" />
                {group.label}
              </a>
            ) : (
              <div
                key={group.label}
                className={`nav-dropdown ${openDropdown === group.label ? 'active' : ''}`}
              >
                <button
                  className="nav-dropdown-trigger"
                  onClick={() => setOpenDropdown(openDropdown === group.label ? null : group.label)}
                >
                  {group.label}
                  <svg className="nav-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className="nav-dropdown-panel">
                  <div className="dropdown-rainbow-bar" />
                  {group.items.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="nav-dropdown-item"
                      style={{ '--item-index': idx }}
                      onClick={closeAll}
                    >
                      <span className="nav-dropdown-item-icon">{item.icon}</span>
                      <div className="nav-dropdown-item-text">
                        <span className="nav-dropdown-item-label">{item.label}</span>
                        <span className="nav-dropdown-item-desc">{item.desc}</span>
                      </div>
                      <svg className="nav-item-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>

        <div className="navbar-actions">
          <a href="#getting-started" className="nav-cta" onClick={closeAll}>
            Get Started
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{marginLeft:'0.4rem'}}>
              <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19'}
          </button>
        </div>
      </div>
    </nav>
  )
}
