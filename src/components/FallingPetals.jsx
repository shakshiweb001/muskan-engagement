import { useMemo } from 'react'

// Lightweight CSS petals drifting over the whole page
export default function FallingPetals({ count = 18 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        key: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 12,
        delay: -Math.random() * 18,
        dur: 12 + Math.random() * 12,
        drift: (Math.random() - 0.5) * 160,
        hue: ['#f4a7b9', '#f7c6cf', '#e8798f', '#fbe1e6'][i % 4],
      })),
    [count]
  )
  return (
    <div className="petal-layer" aria-hidden>
      {petals.map((p) => (
        <span
          key={p.key}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.25,
            background: p.hue,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
