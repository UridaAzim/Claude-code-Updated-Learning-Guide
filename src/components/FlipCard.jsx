import { useState } from 'react'

export function FlipCard({ front, back, color = 'purple', index = 0, height = 300 }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className={`flip-card-wrap flip-color-${color}`}
      style={{ '--flip-index': index, height }}
    >
      <div className={`flip-card-inner ${flipped ? 'flipped' : ''}`}>
        <div className="flip-card-face flip-front">
          {front}
          <button className="flip-btn" onClick={() => setFlipped(true)}>
            Details →
          </button>
        </div>
        <div className="flip-card-face flip-back">
          {back}
          <button className="flip-btn" onClick={() => setFlipped(false)}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  )
}
