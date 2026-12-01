import { useRef } from 'react'
import { projectRoute } from '../projects.js'

// A slow, looping strip of tactile "widget" cards under the hero. Each widget
// is a small, real moment from a project, built like a physical object: a soft
// shell, a glowing gradient panel, a detail row and real buttons.
// Hovering pauses the strip, lifts and tilts the card, and replays its motion.

const Up = () => <span className="w-arr">↑</span>
const Right = () => <span className="w-arr">→</span>

function Widget({ who, label, value, faces, row, buttons }) {
  return (
    <div className="w-shell">
      <div className="w-panel">
        <div className="w-top">
          <span className="w-who">
            <span className="w-dot" />
            {who}
          </span>
          <span className="w-i">i</span>
        </div>
        <span className="w-label">{label}</span>
        <div className="w-value">{value}</div>
        {faces}
      </div>
      <div className="w-row">{row}</div>
      <div className="w-btns">{buttons}</div>
    </div>
  )
}

const Faces = ({ srcs, big, sq }) => (
  <div className={`w-faces ${big ? 'big' : ''} ${sq ? 'sq' : ''}`}>
    {srcs.map((s, i) => (
      <img key={s + i} src={s} alt="" className={`w-face f${i}`} />
    ))}
  </div>
)

const RowItem = ({ icon, title, sub, right }) => (
  <>
    <span className="w-ico">{icon}</span>
    <span className="w-rt">
      <b>{title}</b>
      <small>{sub}</small>
    </span>
    <span className="w-rv">{right}</span>
  </>
)

const CARDS = [
  {
    slug: 'msc-website',
    name: 'MSC',
    title: 'Restock a pharmacy in a few taps',
    grad: ['#4fd1b5', '#0a9e88'],
    w: (
      <Widget
        who="Pharmax"
        label="CART TOTAL"
        value={
          <span className="w-swap">
            <span className="a">₦4,500</span>
            <span className="b">₦9,000</span>
          </span>
        }
        row={
          <RowItem
            icon={<span className="w-pill" />}
            title="Amlodipine 10mg"
            sub="Verified supplier · 30 tabs"
            right={
              <span className="w-qty">
                <span className="w-swap sm">
                  <span className="a">×1</span>
                  <span className="b">×2</span>
                </span>
              </span>
            }
          />
        }
        buttons={
          <>
            <span className="w-b soft round">−</span>
            <span className="w-b soft round w-tap">+</span>
            <span className="w-b dark grow">
              Checkout <Right />
            </span>
          </>
        }
      />
    ),
  },
  {
    slug: 'market',
    name: 'Market',
    title: 'Risk shown before you trade',
    grad: ['#6b6e76', '#1b1c20'],
    w: (
      <Widget
        who="BTC/USDT"
        label="LEVERAGE"
        value={<span className="w-lev" />}
        faces={
          <div className="w-slider">
            <span className="trk" />
            <span className="fil" />
            <span className="thm" />
          </div>
        }
        row={
          <RowItem
            icon={<span className="w-coin">₿</span>}
            title="Est. liquidation"
            sub="Shown before you confirm"
            right={<span className="w-red">$57,982</span>}
          />
        }
        buttons={
          <>
            <span className="w-b soft grow">
              Short <span className="w-arr">↓</span>
            </span>
            <span className="w-b green grow w-tap2">
              Long <Up />
            </span>
          </>
        }
      />
    ),
  },
  {
    href: '#landing',
    name: 'AiD',
    title: 'From scores entered to results released',
    grad: ['#8fb6ff', '#2f6fe8'],
    w: (
      <Widget
        who="SS 1 Science"
        label="SCORES ENTERED"
        value={<span className="w-pct" />}
        faces={<Faces srcs={['/strip/t1.png', '/strip/t2.png', '/strip/t4.png', '/strip/t0.png']} />}
        row={
          <RowItem
            icon={<span className="w-book">✎</span>}
            title="Mrs. Nwosu"
            sub="Form teacher"
            right={
              <span className="w-chip">
                <span className="p">Pending</span>
                <span className="r">Released</span>
              </span>
            }
          />
        }
        buttons={
          <>
            <span className="w-b soft grow">Review</span>
            <span className="w-b dark grow w-tap3">
              Release <Up />
            </span>
          </>
        }
      />
    ),
  },
  {
    slug: 'square',
    name: 'Square',
    title: 'Meet people, not more content',
    grad: ['#c3a6ff', '#7a4ae0'],
    w: (
      <Widget
        who="Lagos"
        label="MAKE SOME FRIENDS"
        value={<span className="w-small">Near you</span>}
        faces={<Faces big srcs={['/strip/friendc.png', '/strip/t2.png', '/strip/t1.png']} sq />}
        row={
          <RowItem
            icon={<img src="/strip/friendc.png" alt="" className="w-av" />}
            title="Temi Olaide"
            sub="@Teemi · 12 mutual"
            right={<span className="w-badge">New</span>}
          />
        }
        buttons={
          <>
            <span className="w-b soft round">✕</span>
            <span className="w-b dark grow w-tap4">
              Say hi <span className="w-arr">☺</span>
            </span>
          </>
        }
      />
    ),
  },
  {
    href: '#landing',
    name: 'GreyFoods',
    title: 'Order a meal in three steps',
    grad: ['#ffb08f', '#f2603d'],
    w: (
      <Widget
        who="Your order"
        label="ORDER TOTAL"
        value="₦2,400"
        faces={
          <div className="w-faces big">
            <img src="/strip/plate.png" alt="" className="w-face w-plate" />
          </div>
        }
        row={
          <RowItem
            icon={<span className="w-ico-txt">🛵</span>}
            title="Jollof & Chicken × 2"
            sub="Arrives in 20–45 mins"
            right="Card"
          />
        }
        buttons={
          <>
            <span className="w-b soft round">◎</span>
            <span className="w-b dark grow w-pay">
              <span className="t1">
                Pay ₦2,400 <Right />
              </span>
              <span className="t2">✓ Paid</span>
            </span>
          </>
        }
      />
    ),
  },
  {
    slug: 'sapa-pay',
    name: 'Sapa Pay',
    title: 'Pay with a scan, not cash',
    grad: ['#8b86ff', '#312d81'],
    w: (
      <Widget
        who="Wallet"
        label="SCAN TO PAY"
        value="₦5,000"
        faces={
          <div className="w-qrwrap">
            <div className="w-qr">
              {Array.from({ length: 25 }, (_, i) => (
                <i key={i} className={[0, 2, 4, 6, 8, 10, 12, 14, 17, 18, 20, 22, 24, 1, 15].includes(i) ? 'on' : ''} />
              ))}
              <span className="w-scan" />
            </div>
          </div>
        }
        row={
          <RowItem
            icon={<span className="w-ico-txt">🏪</span>}
            title="Mama Nkechi Store"
            sub="QR payment · Lagos"
            right={<span className="w-paidtag">✓ Paid</span>}
          />
        }
        buttons={
          <>
            <span className="w-b soft grow">
              Receive <span className="w-arr">↓</span>
            </span>
            <span className="w-b dark grow w-tap5">
              Send <Up />
            </span>
          </>
        }
      />
    ),
  },
  {
    slug: 'eco-hero',
    name: 'Eco-Hero',
    title: 'Recycling that pays you back',
    grad: ['#9be3b7', '#2f8a5f'],
    w: (
      <Widget
        who="Recycler"
        label="YOU’VE EARNED"
        value={
          <span className="w-swap">
            <span className="a">₦20</span>
            <span className="b">₦40</span>
          </span>
        }
        faces={
          <div className="w-binwrap">
            <span className="w-bottle" />
            <span className="w-bin">♻</span>
          </div>
        }
        row={
          <RowItem
            icon={<span className="w-ico-txt">🧴</span>}
            title="Plastic bottles"
            sub="2 items recycled today"
            right="+₦20"
          />
        }
        buttons={
          <>
            <span className="w-b soft round">♻</span>
            <span className="w-b dark grow w-tap6">
              Book pickup <Right />
            </span>
          </>
        }
      />
    ),
  },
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
      style={{ '--g1': card.grad[0], '--g2': card.grad[1] }}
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
      <div className="ps-anim">{card.w}</div>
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
