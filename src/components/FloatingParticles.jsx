import { useState } from 'react'

const colors = [
  'rgba(163, 136, 255, 0.6)',
  'rgba(96, 192, 224, 0.6)',
  'rgba(244, 114, 182, 0.5)',
  'rgba(52, 211, 153, 0.5)',
  'rgba(251, 146, 60, 0.5)',
  'rgba(34, 211, 238, 0.5)',
  'rgba(212, 165, 116, 0.6)',
]

function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 5,
    duration: 12 + Math.random() * 25,
    delay: Math.random() * -20,
    opacity: 0.3 + Math.random() * 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    glow: Math.random() > 0.6,
  }))
}

export function FloatingParticles({ count = 30 }) {
  const [particles] = useState(() => generateParticles(count))

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <span
          key={p.id}
          className={`particle ${p.glow ? 'particle-glow' : ''}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
            background: p.color,
            boxShadow: p.glow ? `0 0 ${p.size * 3}px ${p.color}` : 'none',
          }}
        />
      ))}
    </div>
  )
}
