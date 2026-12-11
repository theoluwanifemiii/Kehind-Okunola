import { useEffect, useRef, useState } from 'react'
import { CONTACT_EMAIL } from '../content.js'
import { BUILT, CLIENTS, FAQS, LEAD_STEPS, MUSIC_TRACKS, TESTIMONIALS } from '../extras.js'
import { SectionHead } from './ui.jsx'
import {
  ChevronUpIcon,
  CopyIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  SpotifyMark,
  StopIcon,
} from './icons.jsx'

// Quiet row of company names under the hero.
export function ClientsRow() {
  return (
    <section className="clients" aria-label="Companies I have designed for">
      <p className="clients-label">Product design for teams at</p>
      <ul className="clients-list">
        {CLIENTS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  )
}

export function LeadSection() {
  return (
    <section className="section" id="process">
      <SectionHead
        label="How I lead design"
        title={
          <>
            From a fuzzy brief
            <br />
            to a shipped product
          </>
        }
        sub="The way I run design on a team, whether I’m the only designer or leading several."
      />
      <ol className="lead-grid container reveal">
        {LEAD_STEPS.map((step, i) => (
          <li className="bento-tile lead-step" key={step.title}>
            <span className="lead-num">{String(i + 1).padStart(2, '0')}</span>
            <div className="bento-t">{step.title}</div>
            <div className="bento-d">{step.desc}</div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function BuiltSection() {
  return (
    <section className="section section-grey" id="built">
      <SectionHead
        label="Beyond the canvas"
        title={
          <>
            I design it,
            <br />
            then I build it
          </>
        }
        sub="I write front-end code too, so my designs come with an understanding of how they get built."
      />
      <div className="built-grid container reveal">
        {BUILT.map((item) => (
          <article className="stat-card built-card" key={item.name}>
            <span className={`chip-badge built-kind ${item.kind === 'In progress' ? '' : 'is-live'}`}>
              <span className={`dot ${item.kind === 'In progress' ? 'dot-ink' : 'dot-live'}`}></span>
              {item.kind}
            </span>
            <h3 className="built-title">{item.name}</h3>
            <p className="stat-sub">{item.desc}</p>
            <ul className="built-stack">
              {item.stack.map((s) => (
                <li className="skill" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

// Hidden until real quotes are added in extras.js.
export function TestimonialsSection() {
  if (!TESTIMONIALS.length) return null
  return (
    <section className="section" id="testimonials">
      <SectionHead
        label="Kind words"
        title={
          <>
            What teams say
            <br />
            about working with me
          </>
        }
      />
      <div className="quote-grid container reveal">
        {TESTIMONIALS.map((t) => (
          <figure className="bento-tile quote-card" key={t.name}>
            <blockquote className="quote-text">“{t.quote}”</blockquote>
            <figcaption className="quote-who">
              {t.url ? (
                <a className="quote-name" href={t.url} target="_blank" rel="noreferrer">
                  {t.name}
                </a>
              ) : (
                <span className="quote-name">{t.name}</span>
              )}
              <span className="quote-role">
                {t.role}
                {t.company ? `, ${t.company}` : ''}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="section section-grey" id="faq">
      <SectionHead
        label="FAQ"
        title={
          <>
            Questions,
            <br />
            answered
          </>
        }
        sub="The things recruiters and founders usually ask first."
      />
      <div className="faq-list reveal">
        {FAQS.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>
              <span>{item.q}</span>
              <PlusIcon />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

// "Copy email" button with a short confirmation.
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`
    }
  }
  return (
    <button type="button" className="btn-s copy-email" onClick={copy}>
      <CopyIcon />
      <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
    </button>
  )
}

// Loads Spotify's iFrame API once. Spotify plays the audio in a hidden frame;
// only our own card is ever shown.
let spotifyApi
function loadSpotifyApi() {
  if (!spotifyApi) {
    spotifyApi = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = resolve
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      script.async = true
      script.onerror = () => {
        spotifyApi = null
        reject(new Error('Spotify could not load'))
      }
      document.body.appendChild(script)
    })
  }
  return spotifyApi
}

// "What I design to" music card: Spotify logo, song and artist, play/pause,
// stop, next, and a small song list. Rides above the footer instead of covering it.
export function MusicPlayer() {
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('idle') // idle | loading | playing | paused
  const [listOpen, setListOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  const [lift, setLift] = useState(0)
  const host = useRef(null)
  const controller = useRef(null)
  const indexRef = useRef(0)
  const wantPlay = useRef(false)
  const lastPos = useRef(0)
  const pendingPlay = useRef(false)
  const retry = useRef(0)

  // How far the footer has scrolled into view, so the card sits just above it.
  useEffect(() => {
    let frame = 0
    const check = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const footer = document.querySelector('.footer')
        const overlap = footer ? window.innerHeight - footer.getBoundingClientRect().top : 0
        setLift(Math.max(0, Math.round(overlap)))
      })
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    window.addEventListener('hashchange', check)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      window.removeEventListener('hashchange', check)
    }
  }, [])

  if (!MUSIC_TRACKS.length) return null
  const track = MUSIC_TRACKS[index]

  // Load a song and play it once Spotify says it is ready. Spotify drops a
  // play command sent while a song is still loading.
  const playTrack = (i) => {
    const c = controller.current
    const t = MUSIC_TRACKS[i]
    indexRef.current = i
    setIndex(i)
    lastPos.current = 0
    wantPlay.current = true
    if (!c) return
    pendingPlay.current = true
    c.loadUri(t.uri, false, t.startAt || 0)
    // Backup in case the ready signal never comes for this load.
    clearTimeout(retry.current)
    retry.current = setTimeout(() => {
      if (pendingPlay.current) {
        pendingPlay.current = false
        c.play()
      }
    }, 2500)
  }

  const next = () => playTrack((indexRef.current + 1) % MUSIC_TRACKS.length)

  // Create the hidden Spotify player on first play, then start the song.
  const ensurePlayer = () =>
    new Promise((resolve, reject) => {
      if (controller.current) return resolve(controller.current)
      loadSpotifyApi()
        .then((IFrameAPI) => {
          const first = MUSIC_TRACKS[indexRef.current]
          const el = document.createElement('div')
          host.current.appendChild(el)
          IFrameAPI.createController(el, { uri: first.uri, width: 300, height: 80 }, (c) => {
            let resolved = false
            c.addListener('ready', () => {
              controller.current = c
              if (!resolved) {
                resolved = true
                resolve(c)
              } else if (pendingPlay.current) {
                pendingPlay.current = false
                clearTimeout(retry.current)
                c.play()
              }
            })
            c.addListener('playback_update', ({ data }) => {
              const { isPaused, position, duration } = data
              // Song finished: move on to the next one.
              if (isPaused && wantPlay.current && duration > 0 && lastPos.current > duration - 1500) {
                lastPos.current = 0
                next()
                return
              }
              lastPos.current = position
              if (!isPaused) {
                wantPlay.current = true
                setStatus('playing')
              } else if (!wantPlay.current) {
                setStatus((s) => (s === 'idle' ? s : 'paused'))
              }
            })
          })
        })
        .catch(reject)
    })

  const playPause = async () => {
    if (status === 'playing') {
      wantPlay.current = false
      controller.current?.pause()
      setStatus('paused')
      return
    }
    setStatus('loading')
    try {
      const fresh = !controller.current
      const c = await ensurePlayer()
      if (status === 'paused') {
        wantPlay.current = true
        c.resume()
      } else if (fresh) {
        // The song is already loaded in the new player, so just start it.
        const t = MUSIC_TRACKS[indexRef.current]
        wantPlay.current = true
        c.play()
        if (t.startAt) setTimeout(() => c.seek(t.startAt), 800)
      } else {
        playTrack(indexRef.current)
      }
    } catch {
      setFailed(true)
      setStatus('idle')
    }
  }

  const stop = () => {
    wantPlay.current = false
    const c = controller.current
    if (c) {
      c.pause()
      c.seek(track.startAt || 0)
    }
    setStatus('idle')
  }

  const pick = async (i) => {
    setStatus('loading')
    try {
      await ensurePlayer()
      wantPlay.current = true
      playTrack(i)
    } catch {
      setFailed(true)
      setStatus('idle')
    }
  }

  const playing = status === 'playing'
  const active = status !== 'idle'
  const sub = failed
    ? 'Spotify didn’t load'
    : status === 'loading'
      ? 'Loading…'
      : status === 'idle'
        ? 'Tap to play'
        : track.artist

  return (
    <div
      className={`np ${playing ? 'is-playing' : ''} ${active ? 'is-active' : ''} ${listOpen ? 'is-list' : ''}`}
      style={lift ? { transform: `translateY(-${lift}px)` } : undefined}
    >
      {/* Spotify's own player lives here, off screen. */}
      <div className="np-hidden" ref={host} aria-hidden="true"></div>

      {listOpen && (
        <div className="np-list" id="np-list">
          <p className="np-head">What I design to</p>
          <ol>
            {MUSIC_TRACKS.map((t, i) => (
              <li key={t.uri}>
                <button
                  type="button"
                  className={i === index && active ? 'on' : ''}
                  aria-current={i === index && active}
                  onClick={() => pick(i)}
                >
                  <span className="np-n">{i + 1}</span>
                  <span className="np-t">
                    <b>{t.title}</b>
                    <em>{t.artist}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="np-note">
            Hearing 30-second clips? Spotify plays full songs once you’re logged in to Spotify in this browser.
          </p>
        </div>
      )}

      <div className="np-bar">
        <button
          type="button"
          className="np-main"
          onClick={playPause}
          aria-label={`${playing ? 'Pause' : 'Play'} ${track.title} by ${track.artist} on Spotify`}
        >
          <span className="np-logo">
            <SpotifyMark />
          </span>
          <span className="np-text">
            <b>{track.title}</b>
            <em>{sub}</em>
          </span>
          <span className="np-wave" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </span>
        </button>
        <button
          type="button"
          className="np-btn np-play"
          onClick={playPause}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        {active && (
          <button type="button" className="np-btn" onClick={stop} aria-label="Stop">
            <StopIcon />
          </button>
        )}
        <button
          type="button"
          className="np-btn"
          onClick={() => (active ? next() : pick((index + 1) % MUSIC_TRACKS.length))}
          aria-label="Next song"
        >
          <NextIcon />
        </button>
        <button
          type="button"
          className="np-btn np-more"
          onClick={() => setListOpen((o) => !o)}
          aria-label={listOpen ? 'Hide song list' : 'Show song list'}
          aria-expanded={listOpen}
          aria-controls="np-list"
        >
          <ChevronUpIcon />
        </button>
      </div>
    </div>
  )
}
