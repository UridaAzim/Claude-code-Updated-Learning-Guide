import { tips } from '../data'
import { FlipCard } from './FlipCard'

const tipColors = ['green', 'blue', 'purple', 'orange', 'pink', 'cyan']
const tipIcons = ['\uD83D\uDCDD', '\uD83C\uDFAF', '\uD83D\uDCE6', '\uD83D\uDE80', '\uD83D\uDD17', '\uD83D\uDCF7', '\uD83D\uDCBB', '\uD83D\uDCA1', '\uD83D\uDD27', '\uD83D\uDCC1']

export function TipsSection() {
  return (
    <section className="section reveal" id="tips">
      <div className="section-header">
        <h2>Pro Tips</h2>
        <p>Master-level tips — flip any card for the full explanation</p>
      </div>
      <div className="flip-grid">
        {tips.map((tip, i) => (
          <FlipCard
            key={tip.title}
            index={i}
            color={tipColors[i % tipColors.length]}
            height={260}
            front={
              <div className="tip-flip-front">
                <div className="tip-flip-icon">{tipIcons[i] || '\uD83D\uDCA1'}</div>
                <h3>{tip.title}</h3>
              </div>
            }
            back={
              <div className="tip-flip-back">
                <h3>{tip.title}</h3>
                <p>{tip.tip}</p>
              </div>
            }
          />
        ))}
      </div>
    </section>
  )
}
