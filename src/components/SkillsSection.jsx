import { useState } from 'react'
import { skills } from '../data'

function SkillCard({ skill, index, isActive, onSelect }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className={`skill-showcase-card ${isActive ? 'active' : ''} skill-color-${skill.color}`}
      style={{ '--card-index': index }}
      onClick={() => onSelect(index)}
    >
      <div className={`skill-card-flipper ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="skill-card-front">
          <div className="skill-card-icon-wrap">
            <span className="skill-card-icon">{skill.icon}</span>
            <div className="skill-icon-ring" />
            <div className="skill-icon-ring ring-2" />
          </div>
          <code className="skill-card-name">{skill.name}</code>
          <p className="skill-card-desc">{skill.description}</p>
          <div className="skill-card-tags">
            {skill.tags.map(tag => (
              <span key={tag} className="skill-tag">#{tag}</span>
            ))}
          </div>
          <button
            className="skill-flip-btn"
            onClick={(e) => { e.stopPropagation(); setFlipped(true) }}
          >
            How it works →
          </button>
        </div>

        {/* Back */}
        <div className="skill-card-back">
          <div className="skill-back-header">
            <span className="skill-card-icon-sm">{skill.icon}</span>
            <code>{skill.name}</code>
          </div>
          <div className="skill-steps">
            {skill.steps.map((step, i) => (
              <div key={i} className="skill-step" style={{ '--step-index': i }}>
                <div className="skill-step-num">{i + 1}</div>
                <div className="skill-step-line" />
                <span className="skill-step-text">{step}</span>
              </div>
            ))}
          </div>
          <div className="skill-example-block">
            <span className="skill-example-label">Try it:</span>
            <code className="skill-example-code">
              <span className="skill-example-prompt">$</span> {skill.example}
            </code>
          </div>
          <button
            className="skill-flip-btn"
            onClick={(e) => { e.stopPropagation(); setFlipped(false) }}
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState(0)
  const current = skills[activeSkill]

  return (
    <section className="section reveal" id="skills">
      <div className="section-header">
        <h2>Skills</h2>
        <p>Reusable, specialized instructions triggered by slash commands — click a card to explore, flip to see how it works</p>
      </div>

      {/* Skill concept banner */}
      <div className="skill-concept reveal">
        <div className="skill-concept-visual">
          <div className="concept-node concept-user">You</div>
          <div className="concept-arrow">
            <svg width="60" height="24" viewBox="0 0 60 24">
              <path d="M0 12 H50 M50 12 L42 6 M50 12 L42 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" className="concept-arrow-path" />
            </svg>
            <span className="concept-label">/skill</span>
          </div>
          <div className="concept-node concept-skill">Skill</div>
          <div className="concept-arrow">
            <svg width="60" height="24" viewBox="0 0 60 24">
              <path d="M0 12 H50 M50 12 L42 6 M50 12 L42 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" className="concept-arrow-path" />
            </svg>
            <span className="concept-label">execute</span>
          </div>
          <div className="concept-node concept-result">Result</div>
        </div>
        <p className="skill-concept-text">
          Skills are <strong>pre-built instruction sets</strong> that expand into full prompts. Type a slash command and Claude handles the rest — reading files, running tools, and delivering results automatically.
        </p>
      </div>

      {/* Showcase grid */}
      <div className="skills-showcase">
        {skills.map((skill, i) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            index={i}
            isActive={activeSkill === i}
            onSelect={setActiveSkill}
          />
        ))}
      </div>

      {/* Detail panel */}
      <div className={`skill-detail-panel skill-color-${current.color}`}>
        <div className="skill-detail-glow" />
        <div className="skill-detail-content">
          <div className="skill-detail-header">
            <span className="skill-detail-icon">{current.icon}</span>
            <div>
              <code className="skill-detail-name">{current.invocation}</code>
              <p className="skill-detail-desc">{current.description}</p>
            </div>
          </div>
          <p className="skill-detail-body">{current.details}</p>
          <div className="skill-detail-footer">
            <span className="skill-detail-example">
              <span className="skill-example-prompt">$</span> {current.example}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
