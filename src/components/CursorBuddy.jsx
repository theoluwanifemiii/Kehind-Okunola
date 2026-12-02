import { useEffect, useRef } from 'react'

// A small avatar that trails the mouse with a springy lag. It grows over links and cards,
// squishes when you press, and leaves a ripple where you click, so the page feels touchable.
// Only on devices with a mouse, and never when the visitor prefers reduced motion.
export default function CursorBuddy() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!fine || reduce || !el) return

    const pos = { x: -100, y: -100 }
    const goal = { x: -100, y: -100 }
    const vel = { x: 0, y: 0 }
    let scale = 1
    let scaleGoal = 1
    let tilt = 0
    let shown = false
    let pressed = false
    let raf = 0

    const OFFSET = 18 // sits just below and right of the pointer tip

    function overClickable(target) {
      return target instanceof Element && target.closest('a, button, [role="button"], .pin-card')
    }

    function onMove(e) {
      goal.x = e.clientX + OFFSET
      goal.y = e.clientY + OFFSET
      if (!shown) {
        pos.x = goal.x
        pos.y = goal.y
        shown = true
        el.classList.add('is-on')
      }
      scaleGoal = pressed ? 0.78 : overClickable(e.target) ? 1.35 : 1
      kick()
    }
    function onDown(e) {
      pressed = true
      scaleGoal = 0.78
      ripple(e.clientX, e.clientY)
      kick()
    }
    function onUp(e) {
      pressed = false
      scaleGoal = overClickable(e.target) ? 1.35 : 1
      kick()
    }
    function onLeave() {
      shown = false
      el.classList.remove('is-on')
    }

    function ripple(x, y) {
      const r = document.createElement('span')
      r.className = 'cursor-ripple'
      r.style.left = `${x}px`
      r.style.top = `${y}px`
      document.body.appendChild(r)
      r.addEventListener('animationend', () => r.remove())
    }

    let prev = 0
    function step(t) {
      const dt = Math.min(0.033, prev ? (t - prev) / 1000 : 0.016)
      prev = t
      // Spring towards the pointer: a little overshoot reads as weight.
      const k = 260
      const c = 24
      vel.x += (k * (goal.x - pos.x) - c * vel.x) * dt
      vel.y += (k * (goal.y - pos.y) - c * vel.y) * dt
      pos.x += vel.x * dt
      pos.y += vel.y * dt
      scale += (scaleGoal - scale) * Math.min(1, dt * 14)
      // Lean into the direction of travel.
      tilt += (Math.max(-25, Math.min(25, vel.x * 0.03)) - tilt) * Math.min(1, dt * 10)
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`
      const still =
        Math.abs(goal.x - pos.x) < 0.1 &&
        Math.abs(goal.y - pos.y) < 0.1 &&
        Math.abs(vel.x) + Math.abs(vel.y) < 0.5 &&
        Math.abs(scaleGoal - scale) < 0.002 &&
        Math.abs(tilt) < 0.05
      raf = still ? 0 : requestAnimationFrame(step)
      if (still) prev = 0
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(step)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="cursor-buddy" aria-hidden="true">
      <img src="/avatar-sm.png" alt="" />
    </div>
  )
}
