import { useRef } from 'react'
import { projectRoute } from '../projects.js'

// A slow, looping strip of project cards under the hero. Each card shows a
// small live component from the project doing its job. Hovering pauses the
// strip, lifts and tilts the card, and restarts its animation.

function Win({ children }) {
  return (
    <div className="ps-win">
      <div className="ps-dots">
        <i />
        <i />
        <i />
      </div>
      <div className="ps-body">{children}</div>
    </div>
  )
}

const MSC = () => (
  <Win>
    <div className="ps-msc">
      <div className="ps-row">
        <span className="ps-pill-img" />
        <div>
          <div className="ps-t">Amlodipine 10mg</div>
          <div className="ps-s">₦4,500 · 30 tabs</div>
        </div>
      </div>
      <div className="ps-stepper">
        <span>−</span>
        <span className="ps-qty">
          <b className="q1">01</b>
          <b className="q2">02</b>
        </span>
        <span className="ps-plus">+</span>
      </div>
      <div className="ps-toast">✓ Added to cart</div>
    </div>
  </Win>
)

const Market = () => (
  <Win>
    <div className="ps-mkt">
      <div className="ps-s">Leverage</div>
      <div className="ps-lev">
        <b className="ps-levnum" />
      </div>
      <div className="ps-track">
        <span className="ps-fill" />
        <span className="ps-thumb" />
      </div>
      <div className="ps-ticks">
        <span>2x</span>
        <span>5x</span>
        <span>10x</span>
        <span>20x</span>
      </div>
      <div className="ps-liq">
        <span>Est. liquidation</span>
        <b>$57,982</b>
      </div>
      <div className="ps-ls">
        <span className="l">Long ↗</span>
        <span className="s">Short ↘</span>
      </div>
    </div>
  </Win>
)

const AiD = () => (
  <Win>
    <div className="ps-aid">
      <div className="ps-s">Scores entered</div>
      <div className="ps-big">
        <span className="ps-count" />
      </div>
      <div className="ps-bar">
        <span />
      </div>
      <div className="ps-chip">
        <span className="pend">Scores pending · 82%</span>
        <span className="rel">Released · 100%</span>
      </div>
      <div className="ps-t">SS 1 Science</div>
      <div className="ps-s">Form teacher: Mrs. Nwosu</div>
    </div>
  </Win>
)

const Square = () => (
  <Win>
    <div className="ps-sq">
      <div className="ps-card c2" />
      <div className="ps-card c1" />
      <div className="ps-sqbtns">
        <span className="x">✕</span>
        <span className="y">☺</span>
      </div>
    </div>
  </Win>
)

const Grey = () => (
  <Win>
    <div className="ps-gf">
      <div className="ps-s">Checkout</div>
      <div className="ps-line">
        <span>Jollof & Chicken × 2</span>
        <b>₦2,400</b>
      </div>
      <div className="ps-line">
        <span>Delivery</span>
        <b>Free</b>
      </div>
      <div className="ps-tog">
        <span className="on">Card</span>
        <span>USSD</span>
      </div>
      <div className="ps-pay">
        <span className="txt">Pay ₦2,400</span>
        <span className="done">✓ Paid</span>
      </div>
    </div>
  </Win>
)

const Sapa = () => (
  <Win>
    <div className="ps-sapa">
      <div className="ps-qr">
        {Array.from({ length: 49 }, (_, i) => (
          <i key={i} className={(i * 7 + (i % 5) * 3) % 3 === 0 || [0, 6, 42, 48].includes(i) ? 'on' : ''} />
        ))}
        <span className="ps-scan" />
      </div>
      <div className="ps-paid">
        <b>✓</b> Paid ₦5,000
      </div>
    </div>
  </Win>
)

const Eco = () => (
  <Win>
    <div className="ps-eco">
      <div className="ps-bottle" />
      <div className="ps-bin">
        <span>♻</span>
      </div>
      <div className="ps-reward">
        <span className="ps-s">You earned</span>
        <b className="ps-earn" />
      </div>
    </div>
  </Win>
)

const CARDS = [
  { slug: 'msc-website', name: 'MSC', color: '#0a9e88', title: 'Restock a pharmacy in a few taps', C: MSC },
  { slug: 'market', name: 'Market', color: '#1b1b1f', title: 'Risk shown before you trade', C: Market },
  { href: '#landing', name: 'AiD', color: '#1f6fe5', title: 'From scores entered to results released', C: AiD },
  { slug: 'square', name: 'Square', color: '#7a4ae0', title: 'Meet people, not more content', C: Square },
  { href: '#landing', name: 'GreyFoods', color: '#f2603d', title: 'Order a meal in three steps', C: Grey },
  { slug: 'sapa-pay', name: 'Sapa Pay', color: '#312d81', title: 'Pay with a scan, not cash', C: Sapa },
  { slug: 'eco-hero', name: 'Eco-Hero', color: '#2f6b55', title: 'Recycling that pays you back', C: Eco },
]

function Card({ card, hidden }) {
  const ref = useRef(null)
  const { C } = card
  const href = card.slug ? projectRoute(card.slug) : card.href

  function onMove(e) {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
  }
  function onEnter() {
    // restart the inner animation so the hovered card plays from the start
    const body = ref.current.querySelector('.ps-anim')
    body.classList.remove('ps-anim')
    void body.offsetWidth
    body.classList.add('ps-anim')
  }
  function onLeave() {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <a
      ref={ref}
      href={href}
      className="ps-cardwrap"
      style={{ '--c': card.color }}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <div className="ps-card-in">
        <div className="ps-name">{card.name}</div>
        <div className="ps-title">{card.title}</div>
        <div className="ps-anim">
          <C />
        </div>
      </div>
    </a>
  )
}

export default function ProofStrip() {
  return (
    <div className="ps" aria-label="Selected projects">
      <div className="ps-track-x">
        {[...CARDS, ...CARDS].map((c, i) => (
          <Card card={c} key={i} hidden={i >= CARDS.length} />
        ))}
      </div>
    </div>
  )
}
