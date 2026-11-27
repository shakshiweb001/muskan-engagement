import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Envelope from './components/Envelope'
import Couple from './components/Couple'
import Countdown from './components/Countdown'
import Calendar from './components/Calendar'
import Ornament from './components/Ornament'
import FallingPetals from './components/FallingPetals'
import MusicToggle from './components/MusicToggle'
import Mandala from './components/Mandala'
import Floral from './components/Floral'
import { EVENT, calendarUrl, mapsUrl } from './data'

const RingsScene = lazy(() => import('./components/RingsScene'))

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] },
})

// Cards flip in like a page turning
const flip = (delay = 0) => ({
  initial: { opacity: 0, rotateY: -75, y: 30, transformPerspective: 900 },
  whileInView: { opacity: 1, rotateY: 0, y: 0, transformPerspective: 900 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, delay, ease: [0.2, 0.7, 0.2, 1] },
})
// Slide in from the side
const slide = (x, delay = 0) => ({
  initial: { opacity: 0, x, scale: 0.96 },
  whileInView: { opacity: 1, x: 0, scale: 1 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] },
})

// Section title whose words rise one by one
function Title({ words, className = '' }) {
  return (
    <motion.h3
      className={`section-title ${className}`}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.14 } } }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="title-word"
          variants={{
            hide: { opacity: 0, y: 40, rotateX: 70, filter: 'blur(6px)' },
            show: { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
          }}
        >
          {w}
        </motion.span>
      ))}
    </motion.h3>
  )
}

const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(EVENT.mapsQuery)}&z=13&output=embed`

const Icon = {
  date: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M12 18c-2-1.4-3.2-2.4-3.2-3.6a1.6 1.6 0 0 1 3.2-.4 1.6 1.6 0 0 1 3.2.4c0 1.2-1.2 2.2-3.2 3.6z" />
    </svg>
  ),
  time: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  venue: (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
}

export default function App() {
  const [opened, setOpened] = useState(() => new URLSearchParams(window.location.search).has('open'))
  const music = useRef(null)

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  const heroIn = (delay) => ({
    initial: { opacity: 0, y: 30, filter: 'blur(6px)' },
    animate: opened ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.1, delay, ease: [0.2, 0.7, 0.2, 1] },
  })

  return (
    <>
      {!opened && <Envelope onOpen={() => music.current?.play()} onDone={() => setOpened(true)} />}
      <MusicToggle ref={music} />
      {opened && <FallingPetals count={window.innerWidth < 640 ? 8 : 18} />}

      <main>
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <Mandala className="hero-mandala" />
          <div className="hero-canvas">
            <Suspense fallback={null}>
              <RingsScene />
            </Suspense>
          </div>
          <div className="hero-content">
            <motion.p className="deva hero-mantra" {...heroIn(0.1)}>
              ॥ श्री गणेशाय नमः ॥
            </motion.p>
            <motion.p className="eyebrow" {...heroIn(0.3)}>
              Together with their families, you are cordially invited to the
            </motion.p>
            <div className="hero-spacer" />
            <motion.h1 className="hero-title" {...heroIn(0.6)}>
              Engagement
            </motion.h1>
            <motion.p className="hero-sub" {...heroIn(0.8)}>
              Ceremony
            </motion.p>
            <motion.div {...heroIn(1)}>
              <Ornament className="gold" />
            </motion.div>
            <motion.h2 className="hero-names" {...heroIn(1.2)}>
              <span>{EVENT.groom}</span>
              <span className="amp">&amp;</span>
              <span>{EVENT.bride}</span>
            </motion.h2>
            <motion.p className="hero-date" {...heroIn(1.45)}>
              <span>Saturday · 05 December 2026</span>
              <span className="dot"> · </span>
              <span>12:00 PM</span>
            </motion.p>
          </div>
          <a className="scroll-cue" href="#story" aria-label="Scroll down">
            <span />
          </a>
        </section>

        {/* ---------- QUOTE ---------- */}
        <section className="quote has-floral" id="story">
          <Floral corner="tl" />
          <Floral corner="br" tone="rose" />
          {['Two hearts…', 'One beautiful journey…', 'A lifetime of togetherness…'].map((l, i) => (
            <motion.p key={l} className="quote-line" {...up(i * 0.35)}>
              {l}
            </motion.p>
          ))}
          <motion.div {...up(1.1)}>
            <Ornament className="gold-dark" />
          </motion.div>
          <motion.p className="quote-body" {...up(1.3)}>
            We would be delighted to have your presence and blessings on this special occasion as we begin
            our journey together.
          </motion.p>
        </section>

        {/* ---------- COUPLE ---------- */}
        <section className="couple has-floral">
          <Floral corner="tr" tone="rose" />
          <Floral corner="bl" />
          <motion.p className="kicker" {...up()}>
            The Couple
          </motion.p>
          <Title words={['She', 'said', <em key="y">yes!</em>]} />
          <div className="couple-stage">
            <div className="couple-halo" />
            <Couple />
          </div>
          <div className="couple-cards">
            <motion.div className="person person-groom" {...up(0.1)}>
              <span className="person-role">The Groom</span>
              <span className="person-name">{EVENT.groom}</span>
            </motion.div>
            <motion.div className="person-rings" {...up(0.25)} aria-hidden>
              <svg viewBox="0 0 60 36">
                <circle cx="22" cy="20" r="12" />
                <circle cx="38" cy="20" r="12" />
                <path d="M22 8 l-3 -4 h6 z" className="gem" />
              </svg>
            </motion.div>
            <motion.div className="person person-bride" {...up(0.4)}>
              <span className="person-role">The Bride</span>
              <span className="person-name">{EVENT.bride}</span>
            </motion.div>
          </div>
        </section>

        {/* ---------- SAVE THE DATE ---------- */}
        <section className="save has-floral">
          <Floral corner="tl" tone="rose" />
          <Floral corner="tr" />
          <motion.p className="kicker" {...up()}>
            Save the Date
          </motion.p>
          <Title words={[<span key="d">5<sup>th</sup></span>, 'December', '2026']} />
          <div className="save-grid">
            <motion.div className="save-card" {...slide(-60, 0.1)}>
              <Calendar />
            </motion.div>
            <motion.div className="save-card countdown-card" {...slide(60, 0.25)}>
              <p className="cd-title">Counting down to forever</p>
              <Countdown />
              <a className="btn btn-gold" href={calendarUrl} target="_blank" rel="noreferrer">
                Add to Calendar
              </a>
            </motion.div>
          </div>
        </section>

        {/* ---------- DETAILS ---------- */}
        <section className="details">
          <motion.p className="kicker light" {...up()}>
            When &amp; Where
          </motion.p>
          <Title className="light" words={['The', 'Celebration']} />
          <div className="detail-grid">
            <motion.article className="detail" {...flip(0.1)}>
              <div className="detail-icon">{Icon.date}</div>
              <h4>Date</h4>
              <p>{EVENT.dateLabel}</p>
            </motion.article>
            <motion.article className="detail" {...flip(0.25)}>
              <div className="detail-icon">{Icon.time}</div>
              <h4>Time</h4>
              <p>{EVENT.timeLabel}</p>
            </motion.article>
            <motion.article className="detail" {...flip(0.4)}>
              <div className="detail-icon">{Icon.venue}</div>
              <h4>Venue</h4>
              <p>
                {EVENT.venueLines.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
              </p>
              <a className="btn btn-outline" href={mapsUrl} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </motion.article>
          </div>

          <motion.div
            className="map-card"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="map-head">
              <span className="map-pin" aria-hidden>
                {Icon.venue}
              </span>
              <div>
                <h4>Find Your Way</h4>
                <p>{EVENT.venueLines.join(', ')}</p>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Venue location on Google Maps"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a className="btn btn-gold map-btn" href={mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps
            </a>
          </motion.div>
        </section>

        {/* ---------- CLOSING ---------- */}
        <section className="closing has-floral">
          <Floral corner="tl" />
          <Floral corner="tr" tone="rose" />
          <div className="rising-hearts" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} style={{ left: `${5 + i * 8}%`, animationDelay: `${(i * 0.9) % 7}s`, fontSize: `${12 + (i % 4) * 6}px` }}>
                ❤
              </span>
            ))}
          </div>
          <motion.div
            className="monogram"
            initial={{ opacity: 0, scale: 0.4, rotate: -180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, type: 'spring', bounce: 0.35 }}
          >
            <span>{EVENT.monogram[0]}</span>
            <em>&amp;</em>
            <span>{EVENT.monogram[1]}</span>
          </motion.div>
          <motion.p className="closing-line" {...up(0.2)}>
            Your presence will make our celebration even more special
          </motion.p>
          <motion.p className="closing-sign" {...up(0.4)}>
            With love &amp; blessings,
            <br />
            The Families of {EVENT.groom.split(' ')[0]} &amp; {EVENT.bride}
          </motion.p>
          <svg className="mountains" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden>
            <path
              d="M0 160 L0 120 L120 70 L200 105 L320 30 L420 95 L520 55 L600 90 L700 20 L820 100 L900 60 L1000 110 L1100 45 L1200 95 L1200 160 Z"
              fill="currentColor"
              opacity=".18"
            />
            <path
              d="M0 160 L0 135 L150 95 L260 125 L380 75 L480 120 L620 70 L760 125 L880 85 L1010 130 L1120 90 L1200 115 L1200 160 Z"
              fill="currentColor"
              opacity=".3"
            />
          </svg>
          <p className="footer">05 · 12 · 2026 · Bilaspur, Himachal Pradesh</p>
        </section>
      </main>
    </>
  )
}
