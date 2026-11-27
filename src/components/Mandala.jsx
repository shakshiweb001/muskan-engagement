// Decorative rotating gold mandala ring (pure SVG)
export default function Mandala({ className = '' }) {
  const petals = Array.from({ length: 24 })
  const dots = Array.from({ length: 48 })
  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden>
      <g fill="none" stroke="currentColor">
        <circle r="190" strokeWidth=".8" opacity=".5" />
        <circle r="176" strokeWidth=".5" strokeDasharray="3 5" opacity=".6" />
        {petals.map((_, i) => (
          <path
            key={i}
            d="M0 -168 C14 -140 14 -116 0 -100 C-14 -116 -14 -140 0 -168 Z"
            strokeWidth=".9"
            transform={`rotate(${i * 15})`}
            opacity=".7"
          />
        ))}
        <circle r="96" strokeWidth=".8" opacity=".6" />
        {petals.map((_, i) => (
          <path
            key={`b${i}`}
            d="M0 -94 Q10 -74 0 -60 Q-10 -74 0 -94Z"
            strokeWidth=".7"
            transform={`rotate(${i * 15 + 7.5})`}
            opacity=".55"
          />
        ))}
        <circle r="56" strokeWidth=".6" strokeDasharray="1 3" opacity=".6" />
      </g>
      <g fill="currentColor">
        {dots.map((_, i) => (
          <circle key={i} r="1.6" cy="-183" transform={`rotate(${i * 7.5})`} opacity=".7" />
        ))}
      </g>
    </svg>
  )
}
