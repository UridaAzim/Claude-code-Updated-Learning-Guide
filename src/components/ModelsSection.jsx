import { models } from '../data'
import { FlipCard } from './FlipCard'

const modelColors = ['purple', 'blue', 'cyan']
const modelIcons = ['\uD83E\uDDE0', '\u26A1', '\uD83D\uDE80']

export function ModelsSection() {
  return (
    <section className="section reveal" id="models">
      <div className="section-header">
        <h2>Available Models</h2>
        <p>Switch models with /model or --model flag — flip to see details</p>
      </div>
      <div className="flip-grid">
        {models.map((model, i) => (
          <FlipCard
            key={model.id}
            index={i}
            color={modelColors[i % modelColors.length]}
            height={300}
            front={
              <div className="model-flip-front">
                <div className="model-flip-icon">{modelIcons[i]}</div>
                <h3>{model.name}</h3>
                <code className="model-flip-id">{model.id}</code>
                <p>{model.description}</p>
              </div>
            }
            back={
              <div className="model-flip-back">
                <div className="model-flip-back-header">
                  <span>{modelIcons[i]}</span>
                  <h3>{model.name}</h3>
                </div>
                <div className="model-flip-stats">
                  <div className="model-stat">
                    <span className="model-stat-label">Context</span>
                    <span className="model-stat-value">{model.contextWindow}</span>
                  </div>
                  <div className="model-stat">
                    <span className="model-stat-label">Best for</span>
                    <span className="model-stat-value">{model.best}</span>
                  </div>
                </div>
                <p className="model-flip-notes">{model.notes}</p>
              </div>
            }
          />
        ))}
      </div>
    </section>
  )
}
