import { skills } from '../data'

export function SkillsSection() {
  return (
    <section className="section reveal" id="skills">
      <div className="section-header">
        <h2>Skills</h2>
        <p>Specialized capabilities triggered by slash commands — more powerful than regular commands</p>
      </div>
      <div className="skills-list">
        {skills.map((skill) => (
          <div className="skill-card reveal" key={skill.name}>
            <div className="skill-header">
              <code className="skill-name">{skill.name}</code>
              <span className="skill-desc">{skill.description}</span>
            </div>
            <p className="skill-details">{skill.details}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
