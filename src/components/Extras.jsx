import { useEffect, useRef, useState } from 'react'
import { CONTACT_EMAIL } from '../content.js'
import { BUILT, CLIENTS, FAQS, LEAD_STEPS, SPOTIFY_PLAYLIST, TESTIMONIALS } from '../extras.js'
import { SectionHead } from './ui.jsx'
import { CloseIcon, CopyIcon, PlusIcon, SpotifyIcon } from './icons.jsx'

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

function playlistId(value) {
  const match = value.match(/playlist[/:]([A-Za-z0-9]+)/)
  return match ? match[1] : value.trim()
}

// Loads Spotify's iFrame API once, so the player can report play and pause.
let spotifyApi
function loadSpotifyApi() {
  if (!spotifyApi) {
    spotifyApi = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = resolve
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      script.async = true
      script.onerror = reject
      document.body.appendChild(script)
    })
  }
  return spotifyApi
}

// Floating "What I design to" player. The Spotify logo stays on it the whole time.
// Collapsed by default, never autoplays, and only loads Spotify once opened.
// Keeps playing when collapsed, and rides above the footer instead of covering it.
// Hidden until a playlist is set in extras.js.
export function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState('idle') // idle | playing | paused
  const [fallback, setFallback] = useState(false)
  const [lift, setLift] = useState(0)
  const mount = useRef(null)
  const id = SPOTIFY_PLAYLIST ? playlistId(SPOTIFY_PLAYLIST) : ''

  // How far the footer has scrolled into view, so the player sits just above it.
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

  // Create the Spotify player the first time it is opened.
  useEffect(() => {
    if (!loaded || fallback || !mount.current) return
    let cancelled = false
    loadSpotifyApi()
      .then((IFrameAPI) => {
        if (cancelled || !mount.current) return
        IFrameAPI.createController(
          mount.current,
          { uri: `spotify:playlist:${id}`, width: '100%', height: 352 },
          (controller) => {
            controller.addListener('playback_update', (e) => {
              setStatus(e.data.isPaused ? 'paused' : 'playing')
            })
          }
        )
      })
      .catch(() => setFallback(true))
    return () => {
      cancelled = true
    }
  }, [loaded, fallback, id])

  if (!id) return null

  const toggle = () => {
    setOpen((o) => !o)
    setLoaded(true)
  }

  const sub = open
    ? 'Tap to hide'
    : status === 'playing'
      ? 'Playing on Spotify'
      : status === 'paused'
        ? 'Paused · Spotify'
        : 'Tap to listen on Spotify'

  return (
    <div
      className={`music ${open ? 'is-open' : ''} ${status === 'playing' ? 'is-playing' : ''}`}
      style={lift ? { transform: `translateY(-${lift}px)` } : undefined}
    >
      {loaded && (
        <div className={`music-panel ${open ? '' : 'is-hidden'}`} aria-hidden={!open}>
          {fallback ? (
            <iframe
              title="Kehinde’s design playlist on Spotify"
              src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`}
              width="100%"
              height="352"
              allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            ></iframe>
          ) : (
            <div ref={mount}></div>
          )}
        </div>
      )}
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? 'Hide the Spotify player' : 'Open the playlist I design to on Spotify'}
      >
        <span className="music-icon">
          <SpotifyIcon />
        </span>
        <span className="music-text">
          <span className="music-title">What I design to</span>
          <span className="music-sub">{sub}</span>
        </span>
        {open ? (
          <span className="music-close" aria-hidden="true">
            <CloseIcon />
          </span>
        ) : (
          <span className="music-bars" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
          </span>
        )}
      </button>
    </div>
  )
}
