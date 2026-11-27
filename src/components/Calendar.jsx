import { motion } from 'framer-motion'
import { EVENT } from '../data'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Calendar() {
  const d = new Date(EVENT.dateISO)
  const year = 2026
  const month = 11 // December
  const day = 5
  const first = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]

  return (
    <div className="calendar" aria-label={`December ${year} calendar, ${day} highlighted`} data-iso={d.toISOString()}>
      <div className="cal-head">
        <span className="cal-month">December</span>
        <span className="cal-year">{year}</span>
      </div>
      <div className="cal-grid">
        {DAYS.map((x) => (
          <span key={x} className="cal-dow">
            {x}
          </span>
        ))}
        {cells.map((n, i) => (
          <motion.span
            key={i}
            className={`cal-day ${n === day ? 'is-day' : ''}`}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.015 * i, duration: 0.35 }}
          >
            {n === day && (
              <svg viewBox="-10 -9 20 19" className="cal-heart" aria-hidden>
                <path d="M0 -3 C0 -9 -10 -9 -10 -2 C-10 4 0 8 0 10 C0 8 10 4 10 -2 C10 -9 0 -9 0 -3Z" />
              </svg>
            )}
            <b>{n ?? ''}</b>
          </motion.span>
        ))}
      </div>
    </div>
  )
}
