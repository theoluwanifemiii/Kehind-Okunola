import { useEffect, useState } from 'react'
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

// Floating "What I design to" player. Collapsed by default, never autoplays,
// and only loads Spotify once opened. Hidden until a playlist is set in extras.js.
export function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [atFooter, setAtFooter] = useState(false)

  // Step out of the way while the footer is on screen, so it never covers it.
  // Checked on scroll so it keeps working after page changes swap the footer.
  useEffect(() => {
    let frame = 0
    const check = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const footer = document.querySelector('.footer')
        setAtFooter(Boolean(footer && footer.getBoundingClientRect().top < window.innerHeight))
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

  if (!SPOTIFY_PLAYLIST) return null
  const id = playlistId(SPOTIFY_PLAYLIST)

  const toggle = () => {
    setOpen((o) => !o)
    setLoaded(true)
  }

  return (
    <div className={`music ${open ? 'is-open' : ''} ${atFooter && !open ? 'is-tucked' : ''}`}>
      {loaded && (
        <div className="music-panel" hidden={!open}>
          <iframe
            title="Kehinde’s design playlist on Spotify"
            src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`}
            width="100%"
            height="352"
            loading="lazy"
            allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          ></iframe>
        </div>
      )}
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? 'Close playlist' : 'Open the playlist I design to'}
      >
        <span className={`music-icon ${open ? 'is-close' : ''}`}>{open ? <CloseIcon /> : <SpotifyIcon />}</span>
        <span className="music-text">
          <span className="music-title">What I design to</span>
          <span className="music-sub">{open ? 'Close' : 'Tap to listen'}</span>
        </span>
        {!open && (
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
