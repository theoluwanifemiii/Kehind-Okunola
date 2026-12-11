import { useRef } from 'react'
import { CV_URL, LINKS, ROUTES } from '../content.js'
import { PROJECTS, projectRoute } from '../projects.js'
import { LIVE_PROJECTS, displayDomain } from '../liveProjects.js'
import LandingSection from '../components/LandingSection.jsx'
import ProofStrip from '../components/ProofStrip.jsx'
import BeyondSection from '../components/Beyond.jsx'
import { PKX_ROUTE } from '../pekinsonx.js'
import { useReveal } from '../useReveal.js'
import { usePinSwing } from '../usePinSwing.js'
import Pin from '../components/Pin.jsx'
import {
  BuiltSection,
  ClientsRow,
  CopyEmailButton,
  FaqSection,
  LeadSection,
  TestimonialsSection,
} from '../components/Extras.jsx'
import { BOOKING_URL } from '../extras.js'
import { Drift, Footer, HomeNav, Pill, PrimaryButton, SectionHead, SecondaryButton } from '../components/ui.jsx'
import {
  ArrowUpRightIcon,
  BoltIcon,
  CapIcon,
  GlobeIcon,
  GridIcon,
  PillIcon,
  UsersIcon,
  DownloadIcon,
  StarIcon,
  TargetIcon,
} from '../components/icons.jsx'

const MARQUEE_ITEMS = [
  'Product Design',
  'UI / UX',
  'Fintech',
  'SaaS',
  'Health Tech',
  'Design Systems',
  'User Research',
  'Prototyping',
  'Product Strategy',
  'Figma',
]

const STATS = [
  { num: '6', sup: '+', label: 'Years Experience', sub: 'Crafting products across Fintech, SaaS and Health Tech' },
  { num: '20', sup: '+', label: 'Projects Shipped', sub: 'MVPs to enterprise scale platforms, zero compromises' },
  { num: '3', label: 'Core Verticals', sub: 'Fintech, SaaS and Health Tech. Deep, not shallow.' },
  { num: 'Global', label: 'Open to Remote', sub: 'Lagos based, available for worldwide collaborations', dark: true },
]

const SKILLS = [
  'Design Leadership',
  'Product Strategy & Vision',
  'End-to-End Product Design',
  'Design Systems',
  'UX Research & Usability Testing',
  'Fintech, Banking & Payments UX',
  'KYC & Compliance Flows',
  'Accessibility (WCAG)',
  'Prototyping',
  'Figma',
]

const CURRENT = [
  { icon: GridIcon, title: 'Ark by Tsion', sub: 'Design Lead · Market, Market Square, Ark Ride, Vivid AI, Linkapp' },
  { icon: PillIcon, title: 'MediCare Supply Chain', sub: 'Design Lead · Digital health' },
  { icon: UsersIcon, title: 'LGF Staff Portal', sub: 'Design Lead · Staff management & training' },
]

const VALUES = [
  { icon: BoltIcon, title: 'Design leadership', desc: 'Led design at 15+ organisations, setting direction, running design reviews and mentoring designers.' },
  { icon: GlobeIcon, title: 'Global reach', desc: 'Shipped products for teams across Nigeria, the UK, the USA and Australia.' },
  { icon: GridIcon, title: 'Systems thinker', desc: 'Built and scaled design systems across mobile and web, boosting team efficiency by over 25%.' },
  { icon: CapIcon, title: 'Educator & founder', desc: 'Founded Pekinson X in 2021 and trained 5,000+ people. M.Sc., University of Ibadan · B.Sc., University of Ilorin · Google UX certificate.', href: PKX_ROUTE },
]

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: LINKS.linkedin, external: true },
  { label: 'Behance', href: LINKS.behance, external: true },
  { label: 'CV', href: CV_URL, external: true },
  { label: 'Pekinson X', href: PKX_ROUTE },
  { label: 'Contact', href: ROUTES.contact },
]

function heroIntro(gsap) {
  gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from('.nav-brand, .nav-right > *', { opacity: 0, y: -14, duration: 0.6, stagger: 0.08 })
    .from('.hero-badge', { opacity: 0, y: 16, duration: 0.6 }, 0.15)
    .from('.hero-heading', { opacity: 0, y: 28, duration: 0.85, ease: 'expo.out' }, 0.25)
    .from('.hero-sub', { opacity: 0, y: 20, duration: 0.7 }, 0.45)
    .from('.hero-btn', { opacity: 0, y: 20, duration: 0.7 }, 0.55)
    .from('.marquee-wrap', { opacity: 0, duration: 0.5 }, 0.65)
    .from('.ps-cardwrap', { opacity: 0, y: 60, duration: 0.8, stagger: 0.06, ease: 'back.out(1.6)' }, 0.65)
}

const [featured, ...others] = PROJECTS
const pair = others.slice(0, 2)
const rest = others.slice(2)
// An odd one out gets a full-width card; the rest sit side by side.
const restFeatured = rest.length % 2 === 1 ? rest[0] : null
const restPairs = restFeatured ? rest.slice(1) : rest

function Cover({ project }) {
  if (project.coverVideo) {
    return (
      <video
        src={project.coverVideo}
        poster={project.cover}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="wc-video"
      />
    )
  }
  return <img src={project.cover} alt="" loading="lazy" decoding="async" />
}

function WorkCard({ project, num, featured = false, reverse = false }) {
  const label = String(num).padStart(2, '0')
  if (featured) {
    return (
      <a href={projectRoute(project.slug)} className={`work-card pin-card work-featured ${reverse ? 'work-reverse' : ''}`}>
        <Pin />
        <div className="wf-copy">
          <div className="wc-num">{num === 1 ? `${label} · Featured case study` : label}</div>
          <Tags items={project.tags} />
          <h3 className="wf-title">{project.name}</h3>
          <p className="wf-desc">{project.summary}</p>
          <span className="wf-cta">
            <span>Read Case Study</span>
            <ArrowUpRightIcon />
          </span>
        </div>
        <div className="wc-visual wf-visual wc-cover" aria-hidden="true">
          <Cover project={project} />
        </div>
      </a>
    )
  }
  return (
    <a href={projectRoute(project.slug)} className="work-card pin-card">
      <Pin />
      <span className="wc-arrow" aria-hidden="true">
        <ArrowUpRightIcon size={16} />
      </span>
      <div className="wc-num">{label}</div>
      <Tags items={project.tags} />
      <h3 className="wc-title">{project.name}</h3>
      <p className="wc-desc">{project.summary}</p>
      <div className="wc-visual wc-visual-sm wc-cover" aria-hidden="true">
        <Cover project={project} />
      </div>
    </a>
  )
}

function Tags({ items }) {
  return (
    <div className="wc-tags">
      {items.map((tag) => (
        <span className="wc-tag" key={tag}>
          {tag}
        </span>
      ))}
    </div>
  )
}

export default function Home() {
  const scope = useRef(null)
  useReveal(scope, heroIntro)
  usePinSwing('.pin-card')

  return (
    <div ref={scope}>
      {/* HERO */}
      <section className="hero">
        <Drift />
        <HomeNav />

        <div className="hero-content">
          <div className="pill hero-badge">
            <span className="hero-stars" role="img" aria-label="Five star rating">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} />
              ))}
            </span>
            35+ Happy Clients
          </div>

          <h1 className="hero-heading">
            I craft products
            <br />
            people actually
            <br />
            enjoy using
          </h1>

          <p className="hero-sub">
            Product Designer crafting clear, purposeful interfaces for Fintech, SaaS, and Health Tech, the
            kind that build trust and get used.
          </p>

          <div className="btn-row hero-btn">
            <PrimaryButton href={ROUTES.work}>View My Work</PrimaryButton>
            <SecondaryButton href={ROUTES.live}>
              <span className="dot dot-live"></span>
              Live Projects
            </SecondaryButton>
          </div>
        </div>

        <ProofStrip />
      </section>

      {/* CLIENTS */}
      <ClientsRow />

      {/* MARQUEE */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="marquee-item" key={i}>
              <span className="m-dot"></span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* WORK */}
      <section className="section section-grey" id="work">
        <SectionHead
          label="Selected Work"
          title={
            <>
              Case studies built
              <br />
              around real people
            </>
          }
          sub="A few projects where clear design turned complex problems into products people trust."
        />

        <div className="work-list container reveal">
          <WorkCard project={featured} num={1} featured />
          <div className="work-pair">
            {pair.map((project, i) => (
              <WorkCard project={project} num={i + 2} key={project.slug} />
            ))}
          </div>
          {restFeatured && <WorkCard project={restFeatured} num={4} featured reverse />}
          {restPairs.length > 0 && (
            <div className="work-pair">
              {restPairs.map((project, i) => (
                <WorkCard project={project} num={i + (restFeatured ? 5 : 4)} key={project.slug} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LANDING PAGES */}
      <LandingSection />

      {/* STATS */}
      <section className="section section-grey">
        <SectionHead
          label="By the numbers"
          title={
            <>
              Six years of shipping
              <br />
              products that matter
            </>
          }
          sub="From early MVPs to enterprise platforms across Fintech, SaaS, and Health Tech."
        />
        <div className="stats-grid container reveal">
          {STATS.map((stat) => (
            <div className={`stat-card ${stat.dark ? 'stat-card-dark' : ''}`} key={stat.label}>
              <div className="stat-num">
                {stat.num}
                {stat.sup && <span className="stat-sup">{stat.sup}</span>}
              </div>
              <div className="stat-lbl">{stat.label}</div>
              <div className="stat-sub">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE PROJECTS */}
      <section className="section" id="live">
        <SectionHead
          label="Live Projects"
          title={
            <>
              Shipped and in
              <br />
              people&rsquo;s hands
            </>
          }
          sub="Products I designed that are live today. Click through and try them yourself."
        />
        <div className="live-grid container reveal">
          {LIVE_PROJECTS.map((p) => (
            <a href={p.url} target="_blank" rel="noreferrer" className="live-card pin-card" key={p.url}>
              <Pin />
              <div className="live-shot">
                <div className="live-bar" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span className="live-url">{displayDomain(p.url)}</span>
                </div>
                <img src={p.image} alt={`${p.name} website`} loading="lazy" decoding="async" />
              </div>
              <div className="live-body">
                <div className="live-meta">
                  <span className="chip-badge">
                    <span className="dot dot-live"></span>
                    Live
                  </span>
                  <span className="live-cat">{p.category}</span>
                </div>
                <h3 className="live-title">{p.name}</h3>
                <p className="live-desc">{p.description}</p>
                <div className="live-foot">
                  {p.role ? <span className="live-role">{p.role}</span> : <span></span>}
                  <span className="live-visit">
                    Visit site
                    <ArrowUpRightIcon />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* HOW I LEAD */}
      <LeadSection />

      {/* I DESIGN AND BUILD */}
      <BuiltSection />

      {/* TESTIMONIALS (hidden until quotes are added) */}
      <TestimonialsSection />

      {/* BEYOND DESIGN: PEKINSON X */}
      <BeyondSection />

      {/* ABOUT */}
      <section className="section" id="about">
        <SectionHead
          label="About"
          className="section-head-tight"
          title={
            <>
              Designing products people
              <br />
              actually enjoy using
            </>
          }
        />

        <div className="about-layout container reveal">
          <div className="about-card">
            <div className="about-id">
              <img src="/avatar.png" alt="Kehinde Okunola" className="about-avatar" />
              <div className="about-id-text">
                <span className="about-name">Kehinde Okunola</span>
                <span className="about-role">Product Designer &amp; Design Lead · Lagos, Nigeria</span>
              </div>
              <span className="chip-badge chip-badge-shadow">
                <span className="dot dot-live"></span>
                Available for Work
              </span>
            </div>

            <p className="about-quote">
              I believe great design is invisible. It just works, <span>and it feels right.</span>
            </p>
            <p className="about-p">
              I&rsquo;m a Product Designer and Design Lead who has led design at{' '}
              <strong>15+ organisations across Nigeria, the UK, the USA and Australia</strong>, in fintech,
              digital banking, cross-border payments, health tech, marketplaces and SaaS.
            </p>
            <p className="about-p">
              I own design from research to launch, with a focus on complex, regulated products like KYC
              onboarding, savings and lending, payments and investing, and on design systems that scale.
            </p>

            <div className="role-list">
              {CURRENT.map(({ icon: Icon, title, sub }) => (
                <div className="role-card" key={title}>
                  <div className="role-icon">
                    <Icon />
                  </div>
                  <div className="role-info">
                    <div className="role-title">{title}</div>
                    <div className="role-sub">{sub}</div>
                  </div>
                  <span className="chip-badge">
                    <span className="dot dot-ink"></span>
                    Current
                  </span>
                </div>
              ))}
            </div>

            <a href={CV_URL} download className="btn-p cv-btn">
              <span className="shine" aria-hidden="true"></span>
              Download my CV
              <DownloadIcon />
            </a>

            <div className="skills-head">Skills and expertise</div>
            <div className="skills">
              {SKILLS.map((skill) => (
                <span className="skill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bento">
            <div className="bento-tile bento-full">
              <div className="bento-icon">
                <TargetIcon />
              </div>
              <div className="bento-t">User centered, always</div>
              <div className="bento-d">
                Every decision traces back to the user. I turn user research, usability testing and data into
                products people trust, and growth the business can measure.
              </div>
            </div>
            {VALUES.map(({ icon: Icon, title, desc, href }) => {
              const Tag = href ? 'a' : 'div'
              return (
                <Tag className={`bento-tile ${href ? 'bento-link' : ''}`} key={title} href={href}>
                  <div className="bento-icon">
                    <Icon />
                  </div>
                  <div className="bento-t">
                    {title}
                    {href && <ArrowUpRightIcon />}
                  </div>
                  <div className="bento-d">{desc}</div>
                </Tag>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* CONTACT */}
      <div className="contact-wrap">
        <Drift />
        <section className="contact" id="contact">
          <div className="contact-bg-text" aria-hidden="true">
            LET&rsquo;S BUILD
          </div>
          <Pill dot="live" className="reveal">
            Let&rsquo;s Work Together
          </Pill>
          <h2 className="display reveal">
            Have a project
            <br />
            <span className="soft">in mind?</span>
          </h2>
          <p className="contact-sub reveal">
            Whether you&rsquo;re building a fintech app, scaling a SaaS product, or solving a health tech
            challenge, I&rsquo;d love to be part of the team.
          </p>
          <div className="btn-row reveal">
            {BOOKING_URL ? (
              <PrimaryButton href={BOOKING_URL} target="_blank" rel="noreferrer">
                Book a 30-min call
              </PrimaryButton>
            ) : (
              <PrimaryButton href={ROUTES.contact}>Get in Touch</PrimaryButton>
            )}
            <CopyEmailButton />
            <SecondaryButton href={LINKS.behance} target="_blank" rel="noreferrer">
              View Behance
              <ArrowUpRightIcon />
            </SecondaryButton>
          </div>
          <p className="contact-note reveal">Open to full-time, contract and freelance roles · Remote or Lagos</p>
        </section>
        <Footer note="All rights reserved." links={FOOTER_LINKS} showAvatar />
      </div>
    </div>
  )
}
