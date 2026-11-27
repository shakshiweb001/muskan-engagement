import { useEffect, useState } from 'react'
import { EVENT } from '../data'

const target = new Date(EVENT.dateISO).getTime()

function diff() {
  const ms = Math.max(0, target - Date.now())
  return {
    Days: Math.floor(ms / 86400000),
    Hours: Math.floor(ms / 3600000) % 24,
    Minutes: Math.floor(ms / 60000) % 60,
    Seconds: Math.floor(ms / 1000) % 60,
    done: ms === 0,
  }
}

export default function Countdown() {
  const [t, setT] = useState(diff)
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  if (t.done) {
    return <p className="countdown-done">The celebration has begun! 💍</p>
  }

  return (
    <div className="countdown">
      {['Days', 'Hours', 'Minutes', 'Seconds'].map((k) => (
        <div className="cd-cell" key={k}>
          <div className="cd-card">
            <span key={t[k]} className="cd-num">
              {String(t[k]).padStart(2, '0')}
            </span>
          </div>
          <span className="cd-label">{k}</span>
        </div>
      ))}
    </div>
  )
}
