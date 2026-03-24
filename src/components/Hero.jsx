export function Hero() {
  return (
    <section className="hero">
      <span className="hero-badge">Anthropic's Official CLI</span>
      <h1>
        The Complete <span className="highlight">Claude Code</span> Guide
      </h1>
      <p>
        Everything you need to know about Claude Code — every tool, command, skill, agent, and configuration option explained in detail.
      </p>
      <div className="hero-buttons">
        <a href="#getting-started" className="btn-primary">Get Started</a>
        <a href="#tools" className="btn-secondary">Explore All Features</a>
      </div>
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">30</span>
          <span className="stat-label">Tools</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">20</span>
          <span className="stat-label">Commands</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">6</span>
          <span className="stat-label">Skills</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">5</span>
          <span className="stat-label">Agents</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">20+</span>
          <span className="stat-label">Sections</span>
        </div>
      </div>
    </section>
  )
}
