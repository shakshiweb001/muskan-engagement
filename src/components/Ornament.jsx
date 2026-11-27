// Gold flourish divider
export default function Ornament({ className = '' }) {
  return (
    <svg className={`ornament ${className}`} viewBox="0 0 240 24" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M4 12 H86" />
        <path d="M154 12 H236" />
        <path d="M86 12 Q98 2 110 12 Q98 22 86 12Z" />
        <path d="M154 12 Q142 2 130 12 Q142 22 154 12Z" />
      </g>
      <path d="M120 3 L126 12 L120 21 L114 12 Z" fill="currentColor" />
      <circle cx="4" cy="12" r="2" fill="currentColor" />
      <circle cx="236" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}
