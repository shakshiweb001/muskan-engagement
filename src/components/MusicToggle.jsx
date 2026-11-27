import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

// Plays public/music.mp3. Phone browsers only allow sound after a tap, so if the
// first attempt is blocked we retry on the guest's next tap anywhere on the page.
const MusicToggle = forwardRef(function MusicToggle(_, ref) {
  const audio = useRef(null)
  const wanted = useRef(false) // guest has opened the invite, so music should play
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)

  const play = () => {
    const a = audio.current
    if (!a) return
    wanted.current = true
    a.volume = 0.6
    const p = a.play()
    if (p && p.then) {
      p.then(() => {
        setPlaying(true)
        setBlocked(false)
      }).catch(() => setBlocked(true))
    }
  }
  useImperativeHandle(ref, () => ({ play }))

  // Retry on the next tap if the browser blocked the first try
  useEffect(() => {
    const retry = () => {
      const a = audio.current
      if (wanted.current && a && a.paused && !a.dataset.userPaused) play()
    }
    const events = ['pointerdown', 'touchend', 'click', 'keydown']
    events.forEach((e) => document.addEventListener(e, retry, { passive: true }))
    return () => events.forEach((e) => document.removeEventListener(e, retry))
  }, [])

  const toggle = (e) => {
    e.stopPropagation()
    const a = audio.current
    if (!a) return
    if (playing) {
      a.dataset.userPaused = '1'
      a.pause()
      setPlaying(false)
    } else {
      delete a.dataset.userPaused
      play()
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src={`${import.meta.env.BASE_URL}music.mp3`}
        loop
        preload="auto"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {blocked && !playing && (
        <button className="music-hint" onClick={toggle}>
          🎵 Tap for music
        </button>
      )}
      <button className={`music-btn ${playing ? 'on' : ''}`} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
        {playing ? (
          <span className="bars" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" className="note" aria-hidden>
            <path d="M9 18V6l11-2v12" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="17.5" cy="16" r="2.5" />
          </svg>
        )}
      </button>
    </>
  )
})

export default MusicToggle
