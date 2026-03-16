export function GettingStarted() {
  return (
    <section className="section reveal" id="getting-started">
      <div className="section-header">
        <h2>Getting Started</h2>
        <p>Install and launch Claude Code in seconds</p>
      </div>
      <div className="code-block">
        <div><span className="comment"># Install Claude Code globally</span></div>
        <div><span className="command">npm install -g @anthropic-ai/claude-code</span></div>
        <br />
        <div><span className="comment"># Navigate to your project</span></div>
        <div><span className="command">cd your-project</span></div>
        <br />
        <div><span className="comment"># Launch Claude Code (interactive)</span></div>
        <div><span className="command">claude</span></div>
        <br />
        <div><span className="comment"># Start with a task</span></div>
        <div><span className="command">claude</span> <span className="flag">"fix the login bug in auth.js"</span></div>
        <br />
        <div><span className="comment"># Non-interactive mode (scripts / CI)</span></div>
        <div><span className="command">claude</span> <span className="flag">-p "explain this codebase"</span></div>
        <br />
        <div><span className="comment"># Resume last conversation</span></div>
        <div><span className="command">claude</span> <span className="flag">--resume</span></div>
        <br />
        <div><span className="comment"># Use a specific model</span></div>
        <div><span className="command">claude</span> <span className="flag">--model claude-sonnet-4-6</span></div>
      </div>
    </section>
  )
}
