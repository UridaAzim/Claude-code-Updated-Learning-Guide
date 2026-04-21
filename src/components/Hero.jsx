import { useState, useEffect } from 'react'
import { FloatingParticles } from './FloatingParticles'
import { RobotScene } from './RobotScene'

const terminalLines = [
  { type: 'cmd', prompt: '$', cmd: 'claude', flag: '"fix the auth bug"' },
  { type: 'out', text: 'Reading src/auth.js...' },
  { type: 'out', text: 'Found issue: token expiry not checked' },
  { type: 'out', text: 'Editing src/auth.js...' },
  { type: 'success', text: '\u2713 Fixed: added token expiry validation' },
  { type: 'cmd', prompt: '$', cmd: 'claude', flag: '"add unit tests"' },
  { type: 'out', text: 'Creating src/auth.test.js...' },
  { type: 'success', text: '\u2713 3 tests written, all passing' },
]

export function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines >= terminalLines.length) {
      const reset = setTimeout(() => setVisibleLines(0), 4000)
      return () => clearTimeout(reset)
    }
    const delay = terminalLines[visibleLines]?.type === 'cmd' ? 1200 : 600
    const timer = setTimeout(() => setVisibleLines(v => v + 1), delay)
    return () => clearTimeout(timer)
  }, [visibleLines])

  return (
    <section className="hero">
      <FloatingParticles count={30} />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="badge-pulse" />
            Anthropic's Official CLI
          </span>
          <h1>
            The Complete<br />
            <span className="highlight">Claude Code</span> Guide
          </h1>
          <p className="hero-subtitle">
            Everything you need to master Claude Code — every tool, command, skill, agent, and configuration explained with examples.
          </p>
          <div className="hero-buttons">
            <a href="#getting-started" className="btn-primary">
              Get Started
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{marginLeft: '0.5rem'}}>
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#whats-new" className="btn-secondary">
              <span className="btn-shimmer" />
              What's New
            </a>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-number">30+</span>
              <span className="hero-trust-label">Tools</span>
            </div>
            <div className="hero-trust-divider" />
            <div className="hero-trust-item">
              <span className="hero-trust-number">20+</span>
              <span className="hero-trust-label">Commands</span>
            </div>
            <div className="hero-trust-divider" />
            <div className="hero-trust-item">
              <span className="hero-trust-number">6</span>
              <span className="hero-trust-label">Skills</span>
            </div>
            <div className="hero-trust-divider" />
            <div className="hero-trust-item">
              <span className="hero-trust-number">5</span>
              <span className="hero-trust-label">Agents</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <RobotScene />
          <div className="hero-terminal">
            <div className="terminal-bar">
              <span className="terminal-dot red" />
              <span className="terminal-dot yellow" />
              <span className="terminal-dot green" />
              <span className="terminal-title">claude</span>
            </div>
            <div className="terminal-body">
              {terminalLines.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  className={`terminal-line ${line.type === 'out' ? 'dim' : ''} ${line.type === 'success' ? 'success' : ''} terminal-line-enter`}
                >
                  {line.type === 'cmd' ? (
                    <>
                      <span className="terminal-prompt">{line.prompt}</span>
                      <span className="terminal-cmd">{line.cmd}</span>
                      <span className="terminal-flag">{line.flag}</span>
                    </>
                  ) : (
                    <span className="terminal-output">{line.text}</span>
                  )}
                </div>
              ))}
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-cursor" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
