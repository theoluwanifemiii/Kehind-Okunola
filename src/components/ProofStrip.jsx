import { useRef } from 'react'
import { projectRoute } from '../projects.js'

// A slow, looping strip of objects under the hero. Each card takes the form of
// the thing it represents: a pharmacy receipt, a trading terminal, a stack of
// result tickets, a people list, a menu picker, a phone and a reward ring.
// Hovering pauses the strip, lifts and tilts the object, and replays its motion.

const Swap = ({ a, b, sm }) => (
  <span className={`w-swap ${sm ? 'sm' : ''}`}>
    <span className="a">{a}</span>
    <span className="b">{b}</span>
  </span>
)

/* 1 · MSC: a printed pharmacy receipt */
const Receipt = () => (
  <div className="rc">
    <div className="rc-slot" />
    <div className="rc-paper">
      <div className="rc-h">
        <b>PHARMAX</b>
        <small>Order #2041 · Ikeja, Lagos</small>
      </div>
      <div className="rc-dash" />
      <div className="rc-li">
        <span>Amlodipine 10mg</span>
        <span className="rc-q"><Swap sm a="×1" b="×2" /></span>
        <span><Swap sm a="₦3,000" b="₦6,000" /></span>
      </div>
      <div className="rc-li">
        <span>Paracetamol 500mg</span>
        <span className="rc-q">×1</span>
        <span>₦1,000</span>
      </div>
      <div className="rc-li">
        <span>Vitamin C 1000</span>
        <span className="rc-q">×1</span>
        <span>₦500</span>
      </div>
      <div className="rc-dash" />
      <div className="rc-tot">
        <span>TOTAL</span>
        <b><Swap a="₦4,500" b="₦7,500" /></b>
      </div>
      <div className="rc-bar">
        {Array.from({ length: 34 }, (_, i) => (
          <i key={i} style={{ width: [1, 2, 1, 3, 1, 2][i % 6] }} />
        ))}
      </div>
      <span className="rc-stamp">✓ VERIFIED SUPPLIER</span>
    </div>
  </div>
)

/* 2 · Market: a dark trading terminal */
const CANDLES = [
  [52, 66, 48, 70], [62, 54, 50, 66], [55, 46, 42, 58], [47, 52, 40, 56], [50, 40, 36, 54],
  [41, 34, 30, 45], [35, 42, 31, 47], [42, 30, 26, 45], [31, 24, 20, 34], [25, 30, 21, 35],
  [29, 20, 16, 32], [21, 14, 10, 25],
]
const Terminal = () => (
  <div className="mk">
    <div className="mk-top">
      <span className="mk-pair"><i>₿</i>BTC/USDT <em>Perp</em></span>
      <span className="mk-px">$64,2<span className="mk-tick" /></span>
    </div>
    <svg className="mk-chart" viewBox="0 0 300 90" preserveAspectRatio="none">
      {[22, 45, 68].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} className="mk-grid" />
      ))}
      {CANDLES.map(([o, c, h, l], i) => {
        const x = 14 + i * 23
        const up = c < o
        return (
          <g key={i} className={`mk-c ${up ? 'up' : 'dn'}`} style={{ animationDelay: `${i * 0.06}s` }}>
            <line x1={x} x2={x} y1={h} y2={l} />
            <rect x={x - 5} y={Math.min(o, c)} width="10" height={Math.max(3, Math.abs(o - c))} rx="1.5" />
          </g>
        )
      })}
      <line className="mk-liq" x1="0" x2="300" y1="80" y2="80" />
    </svg>
    <span className="mk-liqtag">Liq. $57,982</span>
    <div className="mk-lev">
      <span className="mk-sel" />
      <span>2x</span><span>5x</span><span>10x</span><span>20x</span>
    </div>
    <div className="mk-btns">
      <span className="mk-short">Short</span>
      <span className="mk-long">Long 10x ↑</span>
    </div>
  </div>
)

/* 3 · AiD: a stack of result tickets */
const Tickets = () => (
  <div className="tk">
    <div className="tk-ghost g2"><span>SS1 · 021</span><em>Pending</em></div>
    <div className="tk-ghost g1"><span>SS1 · 022</span><em>Pending</em></div>
    <div className="tk-front">
      <div className="tk-r1">
        <span>SS1 · 023</span>
        <span className="w-chip"><span className="p">Pending</span><span className="r">Released</span></span>
      </div>
      <b>Ada Okafor’s report card is ready to release</b>
      <small>Maths A · English B+ · Physics A</small>
      <div className="tk-foot">
        <span className="tk-faces">
          {['t1', 't2', 't4'].map((t) => <img key={t} src={`/strip/${t}.png`} alt="" />)}
        </span>
        <span className="tk-pct">Scores <b className="w-pct" /></span>
      </div>
    </div>
  </div>
)

/* 4 · Square: a people list with hover, pressed and dim states */
const People = () => (
  <div className="sq">
    <div className="sq-tabs">
      <span className="on">Nearby <i>4</i></span>
      <span>Friends</span>
    </div>
    <div className="sq-row">
      <em className="sq-tag blue">IN A ROOM</em>
      <img src="/strip/t2.png" alt="" />
      <span><b>Tobi Adeyemi</b><small>✓✓ Join us, we’re live</small></span>
      <i>3m</i>
    </div>
    <div className="sq-row lift">
      <em className="sq-tag green"><Swap sm a="NEW" b="REQUEST SENT" /></em>
      <img src="/strip/friendc.png" alt="" />
      <span><b>Temi Olaide</b><small>12 mutual friends</small></span>
      <i>1h<u /></i>
      <span className="sq-hint">Say hi 👋</span>
    </div>
    <div className="sq-row dim">
      <em className="sq-tag blue">IN A ROOM</em>
      <img src="/strip/t1.png" alt="" />
      <span><b>Kunle Bada</b><small>Hosting “Afrobeats Fridays”</small></span>
      <i>3h</i>
    </div>
  </div>
)

/* 5 · GreyFoods: a menu picker wheel */
const MENU = [
  ['Fried rice', '#9df06b', '#3a55d9'],
  ['Moi moi', '#7a1f2b', '#f7c9ef'],
  ['Pounded yam', '#1f5c4a', '#e6ff6b'],
  ['Spaghetti', '#ff4a12', '#e6ff4f'],
  ['Jollof rice', '#ffd0f2', '#3a55d9'],
  ['Suya wrap', '#9df06b', '#7a1f2b'],
  ['Ofada stew', '#1f5c4a', '#f7c9ef'],
]
const Picker = () => (
  <div className="pk">
    <div className="pk-win">
      <span className="pk-hl" />
      <div className="pk-reel">
        {[...MENU, ...MENU].map(([n, o, i], k) => (
          <div className="pk-it" key={k}>
            <span className="pk-dot" style={{ '--o': o, '--i': i }} />
            {n}
          </div>
        ))}
      </div>
    </div>
    <div className="pk-pay">
      <span>₦2,400 · 20–45 mins</span>
      <span className="pk-btn"><span className="t1">Pay →</span><span className="t2">✓ Paid</span></span>
    </div>
  </div>
)

/* 6 · Sapa Pay: a phone scanning a QR */
const QR_ON = [0, 1, 2, 4, 5, 6, 7, 9, 11, 13, 14, 15, 17, 18, 20, 22, 24, 26, 27, 28, 30, 31, 32, 34, 35, 38, 40, 42, 43, 44, 45, 46, 48]
const Phone = () => (
  <div className="ph">
    <div className="ph-scr">
      <span className="ph-island" />
      <span className="ph-lbl">Scan to pay</span>
      <div className="ph-cam">
        <span className="ph-c tl" /><span className="ph-c tr" /><span className="ph-c bl" /><span className="ph-c br" />
        <div className="ph-qr">
          {Array.from({ length: 49 }, (_, i) => <i key={i} className={QR_ON.includes(i) ? 'on' : ''} />)}
        </div>
        <span className="w-scan" />
      </div>
      <div className="ph-amt">₦5,000</div>
      <small className="ph-to">Mama Nkechi Store</small>
      <div className="ph-toast"><span>✓</span><div><b>Payment sent</b><small>₦5,000 · just now</small></div></div>
    </div>
  </div>
)

/* 7 · Eco-Hero: a round reward ring */
const Ring = () => (
  <div className="eco">
    <div className="eco-disc">
      <svg viewBox="0 0 200 200" className="eco-svg">
        <circle cx="100" cy="100" r="86" className="eco-trk" />
        <circle cx="100" cy="100" r="86" className="eco-fill" />
      </svg>
      <span className="w-bottle" />
      <div className="eco-c">
        <small>YOU’VE EARNED</small>
        <b><Swap a="₦20" b="₦40" /></b>
        <span>♻ 2 bottles today</span>
      </div>
      <span className="eco-plus">+₦20</span>
    </div>
    <span className="eco-btn">Book pickup →</span>
  </div>
)

const CARDS = [
  { slug: 'msc-website', name: 'MSC', title: 'Restock a pharmacy in a few taps', w: 250, el: <Receipt /> },
  { slug: 'market', name: 'Market', title: 'Risk shown before you trade', w: 330, el: <Terminal /> },
  { href: '#landing', name: 'AiD', title: 'From scores entered to results released', w: 310, el: <Tickets /> },
  { slug: 'square', name: 'Square', title: 'Meet people, not more content', w: 320, el: <People /> },
  { href: '#landing', name: 'GreyFoods', title: 'Order a meal in three steps', w: 280, el: <Picker /> },
  { slug: 'sapa-pay', name: 'Sapa Pay', title: 'Pay with a scan, not cash', w: 210, el: <Phone /> },
  { slug: 'eco-hero', name: 'Eco-Hero', title: 'Recycling that pays you back', w: 250, el: <Ring /> },
]

function Card({ card, hidden }) {
  const ref = useRef(null)
  const href = card.slug ? projectRoute(card.slug) : card.href

  function onMove(e) {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`)
  }
  function onEnter() {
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
      style={{ width: card.w }}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <div className="ps-head">
        <span className="ps-name">{card.name}</span>
        <span className="ps-title">{card.title}</span>
      </div>
      <div className="ps-anim">{card.el}</div>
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
