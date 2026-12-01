import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Cards jump in with a springy bounce, and counters count up, when scrolled into view.
export function useBounce(scope) {
  useLayoutEffect(() => {
    if (reduce()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.bx-jump-group').forEach((group) => {
        const items = group.querySelectorAll('.bx-jump')
        gsap.fromTo(
          items,
          { y: 90, scale: 0.86, rotation: (i) => (i % 2 ? 4 : -4), opacity: 0 },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'elastic.out(1, 0.6)',
            stagger: 0.09,
            scrollTrigger: { trigger: group, start: 'top 85%' },
          }
        )
      })
      gsap.utils.toArray('.bx-count').forEach((el) => {
        const to = Number(el.dataset.to)
        const plain = el.dataset.plain === '1'
        const obj = { v: plain ? to - 5 : 0 }
        gsap.to(obj, {
          v: to,
          duration: plain ? 1 : 1.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            const n = Math.round(obj.v)
            el.textContent = plain ? String(n) : n.toLocaleString('en-US')
          },
        })
      })
    }, scope)
    return () => ctx.revert()
  }, [scope])
}

