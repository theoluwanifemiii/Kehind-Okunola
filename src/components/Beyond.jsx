import { useRef } from 'react'
import { useBounce } from '../useBounce.js'
import { PKX_PARTNER_MAIL, PKX_PHOTOS, PKX_PROGRAMMES, PKX_ROUTE, PKX_STATS } from '../pekinsonx.js'
import { PrimaryButton, SecondaryButton, SectionHead } from './ui.jsx'
import { ArrowRightIcon, ArrowUpRightIcon } from './icons.jsx'

export function Counters({ dark = false }) {
  return (
    <div className={`bx-stats bx-jump-group ${dark ? 'dark' : ''}`}>
      {PKX_STATS.map((s) => (
        <div className="bx-stat bx-jump" key={s.label}>
          <div className="bx-num">
            <span className="bx-count" data-to={s.value} data-plain={s.plain ? '1' : '0'}>
              {s.plain ? s.value : s.value.toLocaleString('en-US')}
            </span>
            {s.suffix}
          </div>
          <div className="bx-lbl">{s.label}</div>
          <div className="bx-sub">{s.sub}</div>
        </div>
      ))}
    </div>
  )
}

export function ProgrammeCards() {
  return (
    <div className="bx-progs bx-jump-group">
      {PKX_PROGRAMMES.map((p) => (
        <article className={`bx-prog bx-jump tone-${p.tone}`} key={p.name}>
          <div className="bx-prog-top">
            <span className={`bx-status ${p.status === 'Ongoing' ? 'live' : ''}`}>
              <i />
              {p.status}
            </span>
            <span className="bx-when">{p.when}</span>
          </div>
          <h3>{p.name}</h3>
          <p className="bx-client">{p.client}</p>
          <p className="bx-body">{p.body}</p>
        </article>
      ))}
    </div>
  )
}

export function PhotoStrip({ photos = PKX_PHOTOS.slice(0, 5) }) {
  return (
    <div className="bx-photos bx-jump-group" aria-label="Pekinson X training sessions">
      {photos.map((p, i) => (
        <figure className="bx-photo bx-jump" key={p.src} style={{ '--r': `${[-3, 2, -1.5, 3, -2.5][i % 5]}deg` }}>
          <img src={p.src} alt={p.caption} loading="lazy" decoding="async" />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function BeyondSection() {
  const scope = useRef(null)
  useBounce(scope)
  return (
    <section className="section section-grey" id="beyond" ref={scope}>
      <SectionHead
        label="Beyond design"
        title={
          <>
            I also build the next
            <br />
            generation of designers
          </>
        }
        sub="In 2021 I founded Pekinson X, a tech academy in Kaduna. We have trained 5,000+ people in design, data, cloud and AI, including on federal and state government programmes."
      />
      <div className="container">
        <Counters />
        <ProgrammeCards />
        <PhotoStrip />
        <div className="bx-ctas reveal">
          <PrimaryButton href={PKX_ROUTE}>
            See Pekinson X
            <ArrowRightIcon />
          </PrimaryButton>
          <SecondaryButton href={PKX_PARTNER_MAIL}>
            Partner with Pekinson X
            <ArrowUpRightIcon />
          </SecondaryButton>
        </div>
      </div>
    </section>
  )
}
