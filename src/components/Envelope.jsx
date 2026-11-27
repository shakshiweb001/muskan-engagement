import { useEffect, useMemo, useRef, useState } from 'react'
import { EVENT } from '../data'
import Mandala from './Mandala'

const STEPS = [
  ['seal', 0],
  ['flap', 550],
  ['letter', 1450],
  ['zoom', 3100],
]

export default function Envelope({ onOpen, onDone }) {
  const [stage, setStage] = useState('idle')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const timers = useRef([])

  const dust = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 6,
        dur: 5 + Math.random() * 6,
        key: i,
      })),
    []
  )
  const burst = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2
        const d = 70 + Math.random() * 70
        return { x: Math.cos(a) * d, y: Math.sin(a) * d, key: i, heart: i % 3 === 0 }
      }),
    []
  )

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const started = useRef(false)
  const open = () => {
    if (started.current) return
    started.current = true
    onOpen?.() // starts the song inside the tap, which phones require
    setTilt({ x: 0, y: 0 })
    STEPS.forEach(([s, t]) => timers.current.push(setTimeout(() => setStage(s), t)))
    timers.current.push(setTimeout(() => onDone?.(), 4300))
  }

  const onMove = (e) => {
    if (stage !== 'idle') return
    const p = e.touches ? e.touches[0] : e
    const x = (p.clientX / window.innerWidth - 0.5) * 2
    const y = (p.clientY / window.innerHeight - 0.5) * 2
    setTilt({ x: -y * 10, y: x * 14 })
  }

  return (
    <div
      className={`intro stage-${stage}`}
      onMouseMove={onMove}
      onTouchMove={onMove}
      onClick={open}
      role="dialog"
      aria-label="Invitation envelope"
    >
      <div className="intro-dust" aria-hidden>
        {dust.map((d) => (
          <span
            key={d.key}
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.dur}s`,
            }}
          />
        ))}
      </div>
      <Mandala className="intro-mandala" />

      <p className="intro-kicker">
        <span className="deva">॥ श्री गणेशाय नमः ॥</span>
        You have received a special invitation
      </p>

      <div className="env-stage">
        <div
          className="env-wrap"
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div className="envelope">
            <div className="env-back" />

            <div className="env-letter">
              <div className="letter-inner">
                <span className="letter-small">The Engagement of</span>
                <span className="letter-names">
                  {EVENT.groom.split(' ')[0]} <em>&amp;</em> {EVENT.bride}
                </span>
                <span className="letter-rule" />
                <span className="letter-date">05 · 12 · 2026</span>
              </div>
            </div>

            <svg className="env-pocket" viewBox="0 0 155 100" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="pkL" x1="0" x2="1">
                  <stop offset="0" stopColor="#5a0d1c" />
                  <stop offset="1" stopColor="#761829" />
                </linearGradient>
                <linearGradient id="pkR" x1="1" x2="0">
                  <stop offset="0" stopColor="#5a0d1c" />
                  <stop offset="1" stopColor="#761829" />
                </linearGradient>
                <linearGradient id="pkB"x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#61101f" />
                  <stop offset="1" stopColor="#8a2235" />
                </linearGradient>
              </defs>
              <polygon points="0,0 0,100 80,54" fill="url(#pkL)" />
              <polygon points="155,0 155,100 75,54" fill="url(#pkR)" />
              <polygon points="0,100 155,100 77.5,46" fill="url(#pkB)" />
              <polyline
                points="0,100 77.5,46 155,100"
                fill="none"
                stroke="#d8b25a"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                opacity=".8"
              />
            </svg>

            <svg className="env-flap" viewBox="0 0 155 62" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7c1a2d" />
                  <stop offset="1" stopColor="#951f37" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 155,0 77.5,62"
                fill="url(#flapG)"
                stroke="#d8b25a"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <button className="env-seal" onClick={open} aria-label="Open the invitation">
              <svg viewBox="0 0 100 100" aria-hidden>
                <defs>
                  <radialGradient id="sealG" cx="40%" cy="35%" r="70%">
                    <stop offset="0" stopColor="#c23b4c" />
                    <stop offset=".6" stopColor="#8d1426" />
                    <stop offset="1" stopColor="#5c0815" />
                  </radialGradient>
                </defs>
                <path
                  d="M50 3 C58 8 62 3 69 8 C75 13 81 11 85 18 C89 25 95 27 95 35 C95 43 99 47 96 55 C93 62 96 68 91 74 C86 80 85 86 77 89 C69 92 66 97 58 97 C50 97 46 100 38 96 C30 92 25 94 19 88 C13 82 8 80 6 72 C4 64 0 60 3 52 C6 44 2 39 6 31 C10 23 11 18 18 13 C25 8 29 4 37 4 C44 4 45 0 50 3 Z"
                  fill="url(#sealG)"
                />
                <circle cx="50" cy="50" r="33" fill="none" stroke="#e7c873" strokeWidth="1.6" opacity=".85" />
                <circle cx="50" cy="50" r="29" fill="none" stroke="#e7c873" strokeWidth=".6" strokeDasharray="2 2.5" opacity=".7" />
              </svg>
              <span className="seal-text">
                {EVENT.monogram[0]}
                <em>&amp;</em>
                {EVENT.monogram[1]}
              </span>
            </button>

            <div className="seal-burst" aria-hidden>
              {burst.map((b) => (
                <span
                  key={b.key}
                  className={b.heart ? 'heart' : ''}
                  style={{ '--x': `${b.x}px`, '--y': `${b.y}px` }}
                >
                  {b.heart ? '❤' : ''}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="env-shadow" />
      </div>

      <p className="intro-hint">
        <span className="tap-dot" /> Tap to open 🎵
      </p>
    </div>
  )
}
