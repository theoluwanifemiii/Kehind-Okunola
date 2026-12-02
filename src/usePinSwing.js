import { useEffect } from 'react'

// Cards hang from a pin at their top edge and swing like a pendulum.
// They lean toward the cursor, get nudged by its movement and by clicks, and sway when the page scrolls.
// Each card's angle is written to the CSS variable --swing; the stylesheet rotates around the pin.

const STIFFNESS = 90 // pull back to rest
const DAMPING = 9 // how fast the swing dies down
const LEAN = 0.8 // how far a hovered card leans toward the cursor (share of max angle)
const PUSH = 0.006 // how much cursor speed pushes the card
const SCROLL_PUSH = 0.015 // how much scroll speed pushes the card

export function usePinSwing(selector = '.pin-card', deps = []) {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const cards = [...document.querySelectorAll(selector)].map((el) => ({
      el,
      angle: 0,
      vel: 0,
      target: 0,
      max: 1,
      visible: false,
      hover: false,
    }))
    if (!cards.length) return

    const sizeOf = (c) => {
      // Wide cards swing less so the corners don't travel too far.
      c.max = Math.min(4, Math.max(1.4, 1600 / c.el.offsetWidth))
    }
    cards.forEach(sizeOf)

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const c = cards.find((x) => x.el === e.target)
        if (c) c.visible = e.isIntersecting
      })
      kick()
    })
    cards.forEach((c) => io.observe(c.el))

    const cleanups = []
    const on = (el, type, fn, opts) => {
      el.addEventListener(type, fn, opts)
      cleanups.push(() => el.removeEventListener(type, fn, opts))
    }

    if (fine) {
      cards.forEach((c) => {
        let lastX = null
        on(c.el, 'pointerenter', (e) => {
          c.hover = true
          lastX = e.clientX
          kick()
        })
        on(c.el, 'pointermove', (e) => {
          const r = c.el.getBoundingClientRect()
          const rel = (e.clientX - (r.left + r.width / 2)) / (r.width / 2) // -1..1
          // The pin is at the top, so pulling the lower part sideways tilts the card the opposite way.
          const depth = Math.min(1, (e.clientY - r.top) / r.height)
          c.target = -rel * c.max * LEAN * depth
          if (lastX !== null) c.vel -= (e.clientX - lastX) * PUSH * c.max * 10 * depth
          lastX = e.clientX
          kick()
        })
        on(c.el, 'pointerleave', () => {
          c.hover = false
          c.target = 0
          lastX = null
          kick()
        })
        on(c.el, 'pointerdown', (e) => {
          const r = c.el.getBoundingClientRect()
          const side = e.clientX < r.left + r.width / 2 ? 1 : -1
          c.vel += side * c.max * 6
          kick()
        })
      })
    }

    let lastY = window.scrollY
    let lastT = performance.now()
    on(
      window,
      'scroll',
      () => {
        const now = performance.now()
        const dy = window.scrollY - lastY
        const dt = Math.max(16, now - lastT)
        lastY = window.scrollY
        lastT = now
        const speed = Math.max(-60, Math.min(60, (dy / dt) * 16))
        cards.forEach((c, i) => {
          if (!c.visible) return
          // All cards swing the same way (so neighbours never bump), each a little differently.
          const vary = 0.8 + 0.4 * ((i * 37) % 10) / 10
          c.vel += speed * SCROLL_PUSH * c.max * vary * 10
        })
        kick()
      },
      { passive: true }
    )
    on(window, 'resize', () => cards.forEach(sizeOf))

    let raf = 0
    let prev = 0
    function step(t) {
      const dt = Math.min(0.033, prev ? (t - prev) / 1000 : 0.016)
      prev = t
      let moving = false
      cards.forEach((c) => {
        if (!c.visible && Math.abs(c.angle) < 0.001) return
        const force = -STIFFNESS * (c.angle - c.target) - DAMPING * c.vel
        c.vel += force * dt
        c.angle += c.vel * dt
        const limit = c.max * 2
        c.angle = Math.max(-limit, Math.min(limit, c.angle))
        if (Math.abs(c.vel) > 0.002 || Math.abs(c.angle - c.target) > 0.002) moving = true
        c.el.style.setProperty('--swing', `${c.angle.toFixed(3)}deg`)
      })
      raf = moving ? requestAnimationFrame(step) : 0
      if (!moving) prev = 0
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(step)
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      cleanups.forEach((fn) => fn())
      cards.forEach((c) => c.el.style.removeProperty('--swing'))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
