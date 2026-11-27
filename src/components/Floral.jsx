// Watercolour-style rose & leaf corner bouquet (pure SVG, gently swaying)
const PALETTES = {
  pink: ['#f9d3da', '#f2aebd', '#e2849a', '#b84a63'],
  peach: ['#fde3cd', '#f8c7a3', '#f0a985', '#c97a55'],
  rose: ['#f4a3b6', '#e07892', '#c9506e', '#8f2440'],
  ivory: ['#fff7ec', '#f6e6cf', '#ead2b0', '#b9956a'],
}

function Rose({ x, y, s = 1, tone = 'pink' }) {
  const [c1, c2, c3, c4] = PALETTES[tone]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="24" fill={c1} opacity=".45" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cy="-13" rx="15" ry="17" fill={c1} stroke={c2} strokeWidth=".8" transform={`rotate(${a})`} />
      ))}
      {[36, 108, 180, 252, 324].map((a) => (
        <ellipse key={a} cy="-8" rx="11" ry="12" fill={c2} stroke={c3} strokeWidth=".6" transform={`rotate(${a})`} />
      ))}
      <circle r="8.5" fill={c3} />
      <path d="M-5 1 Q-1 -7 5 -1 Q2 6 -3 2 Q0 -2 2 0" stroke={c4} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Leaf({ x, y, r, s = 1, c = '#7d9b76' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 Q22 -18 50 -4 Q24 10 0 0 Z" fill={c} />
      <path d="M2 0 Q24 -6 48 -4" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1" fill="none" />
    </g>
  )
}

function Baby({ x, y, r }) {
  // gypsophila sprig
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0 0 L40 0 M22 0 L34 -10 M28 0 L38 10" stroke="#a9b89a" strokeWidth="1" fill="none" />
      {[[40, 0], [34, -10], [38, 10], [44, -4], [44, 5]].map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r="2.6" fill="#fffdf6" stroke="#e8dcc6" strokeWidth=".5" />
      ))}
    </g>
  )
}

const FLIP = {
  tl: '',
  tr: 'translate(260 0) scale(-1 1)',
  bl: 'translate(0 260) scale(1 -1)',
  br: 'translate(260 260) scale(-1 -1)',
}

export default function Floral({ corner = 'tl', tone = 'pink', className = '' }) {
  return (
    <svg className={`floral floral-${corner} ${className}`} viewBox="0 0 260 260" aria-hidden>
      <g transform={FLIP[corner]}>
        <Leaf x={20} y={150} r={75} s={1.1} c="#6f8f68" />
        <Leaf x={70} y={36} r={-12} s={1.2} />
        <Leaf x={140} y={36} r={14} s={1} c="#93ad86" />
        <Leaf x={30} y={95} r={92} s={0.9} c="#93ad86" />
        <Leaf x={110} y={100} r={38} s={0.9} c="#5f7f5a" />
        <Leaf x={60} y={110} r={70} s={0.8} />
        <Leaf x={180} y={50} r={-6} s={0.8} c="#c7a75a" />
        <Leaf x={40} y={190} r={100} s={0.7} c="#c7a75a" />
        <Baby x={150} y={70} r={20} />
        <Baby x={70} y={150} r={70} />
        <Baby x={190} y={30} r={-10} />
        <Rose x={62} y={62} s={1.35} tone={tone} />
        <Rose x={130} y={52} s={0.9} tone="peach" />
        <Rose x={48} y={128} s={0.8} tone={tone === 'pink' ? 'rose' : 'pink'} />
        <Rose x={175} y={84} s={0.45} tone="ivory" />
      </g>
    </svg>
  )
}
