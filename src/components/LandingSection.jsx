import { useEffect, useRef, useState } from 'react'
import { LANDING_PAGES } from '../landingPages.js'
import { SectionHead } from './ui.jsx'
import { ArrowUpRightIcon } from './icons.jsx'

function DecisionsDialog({ page, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="lp-overlay" onClick={onClose}>
      <div
        className="lp-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lp-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lp-dialog-head">
          <div>
            <div className="eyebrow">{page.label}</div>
            <h3 id="lp-dialog-title" className="lp-dialog-title">
              {page.name}
            </h3>
          </div>
          <button ref={closeRef} type="button" className="btn-s btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="lp-dialog-body">
          <div className="lp-full">
            <img src={page.full} alt={`${page.name} full landing page`} />
          </div>
          <aside className="lp-notes">
            <p className="lp-goal">{page.goal}</p>
            {page.decisions.map((d, i) => (
              <div className="lp-note" key={d.title}>
                <span className="lp-note-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="lp-note-t">{d.title}</div>
                <p className="lp-note-d">{d.body}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  )
}

export default function LandingSection() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section" id="landing">
      <SectionHead
        label="Landing Pages"
        title={
          <>
            Pages built to
            <br />
            turn visitors into users
          </>
        }
        sub="Marketing pages designed around one goal each. Open one to see the full page and the decisions behind it."
      />
      <div className="lp-grid container reveal">
        {LANDING_PAGES.map((p) => (
          <article className="lp-card" key={p.id}>
            <div className="lp-video">
              <video src={p.video} poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            </div>
            <div className="lp-body">
              <div className="lp-label">{p.label}</div>
              <h3 className="lp-title">{p.name}</h3>
              <p className="lp-desc">{p.goal}</p>
              <button type="button" className="lp-btn" onClick={() => setOpen(p)}>
                See design decisions
                <ArrowUpRightIcon />
              </button>
            </div>
          </article>
        ))}
      </div>
      {open && <DecisionsDialog page={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
