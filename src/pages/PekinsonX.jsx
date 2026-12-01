import { useRef } from 'react'
import { LINKS, ROUTES } from '../content.js'
import { useReveal } from '../useReveal.js'
import { BackNav, Drift, Footer, Pill, PrimaryButton, SecondaryButton, SectionHead } from '../components/ui.jsx'
import { ArrowUpRightIcon } from '../components/icons.jsx'
import { Counters, PhotoStrip, ProgrammeCards } from '../components/Beyond.jsx'
import { useBounce } from '../useBounce.js'
import {
  PKX_APPROACH,
  PKX_OTHER,
  PKX_PARTNER_MAIL,
  PKX_PARTNERS,
  PKX_PHOTOS,
  PKX_TRACKS,
} from '../pekinsonx.js'

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: LINKS.linkedin, external: true },
  { label: 'Work', href: ROUTES.work },
  { label: 'Contact', href: ROUTES.contact },
]

function intro(gsap) {
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.nav > *', { opacity: 0, y: -14, duration: 0.6, stagger: 0.08 })
    .from('.cs-hero > *', { opacity: 0, y: 22, duration: 0.75, stagger: 0.08 }, 0.15)
}

export default function PekinsonX() {
  const scope = useRef(null)
  useReveal(scope, intro)
  useBounce(scope)

  return (
    <div ref={scope}>
      <header className="cs-header">
        <Drift />
        <BackNav href="#beyond" label="Back to portfolio" />
        <div className="cs-hero">
          <Pill dot="live">Founder · Tech education · Since 2021</Pill>
          <h1 className="cs-h1">Pekinson X: empowering young minds to thrive in tech</h1>
          <p className="cs-lede">
            I started Pekinson X in 2021 in a small space in Barnawa, Kaduna. Lots of young Nigerians wanted to get into
            tech but had no structure to follow, no one to guide them and no real-world practice. So we built training
            that actually works.
          </p>
          <div className="btn-row pj-hero-btns">
            <PrimaryButton href={PKX_PARTNER_MAIL}>
              Partner with Pekinson X
              <ArrowUpRightIcon />
            </PrimaryButton>
            <SecondaryButton href="#pkx-programmes">See our programmes</SecondaryButton>
          </div>
          <div className="cs-meta">
            {[
              ['My role', 'Founder & lead instructor'],
              ['Based in', 'Kaduna · delivers nationwide'],
              ['Formats', 'Physical, hybrid, remote'],
              ['Cohorts', '30–100 people · 2–12 months'],
            ].map(([label, value]) => (
              <div className="meta-card" key={label}>
                <div className="meta-label">{label}</div>
                <div className="meta-value">{value}</div>
              </div>
            ))}
          </div>
          <div className="pkx-hero-photo">
            <img src={PKX_PHOTOS[0].src} alt={PKX_PHOTOS[0].caption} />
            <span className="pkx-hero-tag">{PKX_PHOTOS[0].caption}</span>
          </div>
        </div>
      </header>

      {/* NUMBERS */}
      <section className="section">
        <div className="container">
          <Counters />
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="section section-grey" id="pkx-programmes">
        <SectionHead
          label="Government programmes"
          title={
            <>
              Trusted to train at
              <br />
              federal and state level
            </>
          }
          sub="We run cohorts from start to finish: enrolment, teaching, assessment, certification and reporting to the sponsor."
        />
        <div className="container">
          <ProgrammeCards />
          <ul className="pkx-other reveal">
            {PKX_OTHER.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRACKS */}
      <section className="section">
        <SectionHead
          label="What we teach"
          title="Six tracks, one goal: job-ready"
          sub="Every track is project-based and taught by people who work in the industry."
        />
        <div className="pkx-tracks container bx-jump-group">
          {PKX_TRACKS.map((t, i) => (
            <div className="pkx-track bx-jump" key={t.title}>
              <span className="pkx-track-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section className="section section-grey">
        <SectionHead
          label="How a cohort runs"
          title="Built to produce work, not just watch slides"
          sub="Students finish with a portfolio, a project and a skill they can use."
        />
        <ol className="pj-process container-cs reveal">
          {PKX_APPROACH.map((p, i) => (
            <li className="pj-step" key={p.step}>
              <span className="pj-step-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="pj-step-t">{p.step}</span>
              <ul>
                <li>{p.body}</li>
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* PHOTOS */}
      <section className="section">
        <SectionHead label="In the room" title="Training in action" sub="Real sessions from Pekinson X cohorts." />
        <div className="container">
          <PhotoStrip photos={PKX_PHOTOS.slice(1, 6)} />
        </div>
      </section>

      {/* PARTNERS + OUTCOMES */}
      <section className="section section-grey">
        <SectionHead
          label="Partners & outcomes"
          title="Where we teach, and where students go"
          sub="We have taught with these institutions, and our graduates now work in Nigeria, the UK, the USA and Australia."
        />
        <div className="container">
          <div className="pkx-partners reveal">
            {PKX_PARTNERS.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <div className="pj-cards pj-cards-3 reveal pkx-outcomes">
            {[
              ['5,000+ trained', 'Through our own cohorts, partner institutions and government programmes.'],
              ['35% better portfolios', 'Reported student portfolio quality gain during our Greysoft Technologies engagement.'],
              ['Placed worldwide', 'Graduates working in tech roles in Nigeria, the UK, the USA and Australia.'],
            ].map(([t, d]) => (
              <div className="pj-card" key={t}>
                <div className="pj-card-t">{t}</div>
                <div className="pj-card-d">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="contact-wrap">
        <Drift />
        <section className="cs-conclusion">
          <Pill dot="live" className="reveal">
            Work with us
          </Pill>
          <h2 className="h2 cs-conclusion-h reveal">Need to train a team or a cohort?</h2>
          <p className="contact-sub reveal">
            We bring the curriculum, the instructors and the structure. You bring the people. Physical, hybrid or
            remote, anywhere in Nigeria.
          </p>
          <div className="btn-row reveal">
            <PrimaryButton href={PKX_PARTNER_MAIL}>
              Partner with Pekinson X
              <ArrowUpRightIcon />
            </PrimaryButton>
            <SecondaryButton href={ROUTES.work}>See my design work</SecondaryButton>
          </div>
        </section>
        <Footer note="All rights reserved." links={FOOTER_LINKS} />
      </div>
    </div>
  )
}
