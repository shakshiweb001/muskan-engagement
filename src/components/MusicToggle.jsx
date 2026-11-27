import { forwardRef, useImperativeHandle, useRef, useState } from 'react'

// Plays /music.mp3 if you place a song at public/music.mp3. Hidden if none exists.
const MusicToggle = forwardRef(function MusicToggle(_, ref) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  const play = () => {
    const a = audio.current
    if (!a) return
    a.volume = 0.5
    a.play().then(() => setPlaying(true)).catch(() => {})
  }
  useImperativeHandle(ref, () => ({ play }))

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (playing) {
      a.pause()
      setPlaying(false)
    } else play()
  }

  return (
    <>
      <audio ref={audio} src="/music.mp3" loop preload="auto" onError={() => setAvailable(false)} />
      {available && (
        <button className={`music-btn ${playing ? 'on' : ''}`} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
          <span className="bars" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
        </button>
      )}
    </>
  )
})

export default MusicToggle
