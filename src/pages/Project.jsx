import { useRef } from 'react'
import { LINKS, ROUTES } from '../content.js'
import { PROJECTS, projectRoute } from '../projects.js'
import { useReveal } from '../useReveal.js'
import { BackNav, Drift, Footer, Pill, PrimaryButton, SectionHead, SecondaryButton } from '../components/ui.jsx'
import { ArrowRightIcon, ArrowUpRightIcon, BehanceIcon } from '../components/icons.jsx'

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: LINKS.linkedin, external: true },
  { label: 'Behance', href: LINKS.behance, external: true },
  { label: 'Contact', href: ROUTES.contact },
]

function projectIntro(gsap) {
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.nav > *', { opacity: 0, y: -14, duration: 0.6, stagger: 0.08 })
    .from('.cs-hero > *', { opacity: 0, y: 22, duration: 0.75, stagger: 0.08 }, 0.15)
}

function BehanceButton({ href, children = 'View on Behance' }) {
  return (
    <SecondaryButton href={href} target="_blank" rel="noreferrer">
      <BehanceIcon size={16} />
      {children}
      <ArrowUpRightIcon />
    </SecondaryButton>
  )
}

function Paragraphs({ items }) {
  return items.map((text) => (
    <p className="body-lg pj-p" key={text.slice(0, 32)}>
      {text}
    </p>
  ))
}

function Figure({ src, caption, video, poster, tall = false, priority = false }) {
  return (
    <figure className={`pj-figure ${tall ? 'pj-figure-tall' : ''}`}>
      {video ? (
        <video src={video} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={caption} />
      ) : tall ? (
        <div className="pj-scroll" tabIndex={0} aria-label={`${caption} (scroll to see the full page)`}>
          <img src={src} alt={caption} loading="lazy" decoding="async" />
        </div>
      ) : (
        <img src={src} alt={caption} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function Project({ project }) {
  const scope = useRef(null)
  useReveal(scope, projectIntro)

  const index = PROJECTS.indexOf(project)
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  let n = 0
  const num = () => String(++n).padStart(2, '0')

  return (
    <div ref={scope}>
      {/* HERO */}
      <header className="cs-header">
        <Drift />
        <BackNav href={ROUTES.work} label="Back to work" />
        <div className="cs-hero">
          <Pill dot="live">{project.notice ? '' : 'Case study · '}{project.category}</Pill>
          <h1 className="cs-h1">{project.title}</h1>
          <p className="cs-lede">{project.lede}</p>
          {project.notice && <p className="pj-notice">{project.notice}</p>}
          {(project.behance || project.live) && (
            <div className="btn-row pj-hero-btns">
              {project.live && (
                <PrimaryButton href={project.live} target="_blank" rel="noreferrer">
                  Visit live site
                  <ArrowUpRightIcon />
                </PrimaryButton>
              )}
              {project.behance && <BehanceButton href={project.behance} />}
            </div>
          )}
          <div className="cs-meta">
            {project.meta.map((m) => (
              <div className="meta-card" key={m.label}>
                <div className="meta-label">{m.label}</div>
                <div className="meta-value">{m.value}</div>
              </div>
            ))}
          </div>
          <div
            className={`pj-cover ${project.coverVideo ? 'pj-cover-video' : ''} ${
              project.coverPortrait ? 'pj-cover-portrait' : ''
            }`}
          >
            {project.coverVideo ? (
              <video
                src={project.coverVideo}
                poster={project.cover}
                autoPlay
                muted
                loop
                playsInline
                aria-label={`${project.name} app walkthrough`}
              />
            ) : (
              <img src={project.cover} alt={`${project.name} cover`} />
            )}
          </div>
        </div>
      </header>

      {/* CONTEXT */}
      {project.story && (
        <section className="section">
          <div className="pj-story container-cs reveal">
            <div className="eyebrow">
              {num()} · {project.story.label}
            </div>
            <h2 className="h3-lg">{project.story.title}</h2>
            <Paragraphs items={project.story.body} />
          </div>
        </section>
      )}

      {/* PROBLEM + SOLUTION */}
      {project.problem && (
        <section className={`section ${project.story ? 'section-grey' : ''}`}>
          <div className="cs-two container reveal">
            <div>
              <div className="eyebrow">{num()} · The problem</div>
              <h2 className="h3-lg">{project.problem.title}</h2>
              <Paragraphs items={project.problem.body} />
            </div>
            <div>
              <div className="eyebrow">{num()} · The solution</div>
              <h2 className="h3-lg">{project.solution.title}</h2>
              <Paragraphs items={project.solution.body} />
            </div>
          </div>
        </section>
      )}

      {/* STORIES (problem → fix pairs) */}
      {project.stories && (
        <section className="section">
          <SectionHead label={project.stories.label} title={project.stories.title} sub={project.stories.sub} />
          <div className="pj-stories container-cs">
            {project.stories.items.map((s, i) => (
              <article className="pj-story-card reveal" key={s.title}>
                <div className="pj-story-copy">
                  <div className="eyebrow">Story {String(i + 1).padStart(2, '0')}</div>
                  <h3 className="pj-story-title">{s.title}</h3>
                  <p className="body">{s.problem}</p>
                  <div className="pj-fix">
                    <span className="pj-fix-label">The fix</span>
                    {s.fix}
                  </div>
                </div>
                <div className="pj-story-img">
                  <img src={s.image} alt={s.title} loading="lazy" decoding="async" />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* RESEARCH INSIGHTS */}
      {project.insights && (
        <section className="section">
          <SectionHead label={project.insights.label} title={project.insights.title} sub={project.insights.sub} />
          <div className="pj-cards pj-cards-3 container-cs reveal">
            {project.insights.items.map((item) => (
              <div className="pj-card" key={item.title}>
                <div className="pj-card-t">{item.title}</div>
                <div className="pj-card-d">{item.body}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* COMPETITIVE TABLE */}
      {project.comparison && (
        <section className="section section-grey">
          <SectionHead label="Competitive analysis" title={project.comparison.title} sub={project.comparison.sub} />
          <div className="table-wrap container-cs reveal">
            <table className="cs-table">
              <thead>
                <tr>
                  {project.comparison.columns.map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {project.comparison.rows.map(([first, ...rest]) => (
                  <tr key={first}>
                    <th scope="row">{first}</th>
                    {rest.map((cell, i) => (
                      <td key={i} className={i === rest.length - 1 ? 'strong' : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
                {project.comparison.highlight && (
                  <tr className="row-dark">
                    <th scope="row">{project.comparison.highlight[0]}</th>
                    {project.comparison.highlight.slice(1).map((cell, i, all) => (
                      <td key={i} className={i === all.length - 1 ? 'strong' : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* PROCESS */}
      {project.process && (
        <section className="section">
          <SectionHead
            label="Design process"
            title={project.processTitle || 'How we got there'}
            sub={
              project.processSub ||
              'A design thinking process, from understanding the people we were designing for to testing the result.'
            }
          />
          <ol className="pj-process container-cs reveal">
            {project.process.map((p, i) => (
              <li className="pj-step" key={p.step}>
                <span className="pj-step-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="pj-step-t">{p.step}</span>
                <ul>
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* GALLERY */}
      {project.gallery?.length > 0 && (
        <section className="section section-grey">
          <SectionHead
            label="The work"
            title={project.galleryTitle || 'From research to final screens'}
            sub={
              project.behance
                ? 'Highlights from the project. The full case study, with every screen, is on Behance.'
                : 'Highlights from the design, on mobile and web.'
            }
          />
          <div className="pj-gallery container-cs">
            {project.gallery.map((g) => (
              <div className="reveal" key={g.src || g.video}>
                <Figure {...g} />
              </div>
            ))}
          </div>
          {project.behance && (
            <div className="pj-gallery-cta reveal">
              <BehanceButton href={project.behance}>See every screen on Behance</BehanceButton>
            </div>
          )}
        </section>
      )}

      {/* OUTCOME */}
      {project.outcome && (
        <section className="section">
          <SectionHead label="Outcome" title={project.outcome.title} />
          <div
            className={`pj-cards container-cs reveal ${
              project.outcome.items.length === 4 ? 'pj-cards-4' : 'pj-cards-3'
            }`}
          >
            {project.outcome.items.map((item) => (
              <div className="pj-card" key={item.title}>
                <div className="pj-card-t">{item.title}</div>
                <div className="pj-card-d">{item.body}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CONCLUSION */}
      <div className="contact-wrap">
        <Drift />
        <section className="cs-conclusion">
          <Pill dot="live" className="reveal">
            Conclusion
          </Pill>
          <h2 className="h2 cs-conclusion-h reveal">{project.name}</h2>
          <p className="contact-sub reveal">{project.conclusion}</p>
          <div className="btn-row reveal">
            <PrimaryButton href={ROUTES.contact}>Get in Touch</PrimaryButton>
            {project.behance && <BehanceButton href={project.behance} />}
            {project.live && (
              <SecondaryButton href={project.live} target="_blank" rel="noreferrer">
                Visit live site
                <ArrowUpRightIcon />
              </SecondaryButton>
            )}
          </div>

          <a href={projectRoute(next.slug)} className="next-card reveal">
            <div>
              <div className="eyebrow">Next case study</div>
              <div className="next-title">{next.name}</div>
            </div>
            <span className="next-arrow">
              <ArrowRightIcon size={18} />
            </span>
          </a>
        </section>
        <Footer note="All rights reserved." links={FOOTER_LINKS} />
      </div>
    </div>
  )
}
