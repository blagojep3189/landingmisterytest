import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function formatCount(v: number, dec: number, suffix: string) {
  let s = dec ? v.toFixed(dec) : Math.round(v).toString()
  if (!dec) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return s + suffix
}

/**
 * Reveal-on-scroll (.reveal), parallax ([data-speed]) i count-up (`[data-count]`).
 * Sve preko GSAP ScrollTrigger-a. Poštuje prefers-reduced-motion.
 */
export function useReveal() {
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      // --- brojači (rade i u reduced-motion, samo bez animacije) ---
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = parseFloat(el.dataset.count || '0')
        const dec = parseInt(el.dataset.decimals || '0', 10)
        const suffix = el.dataset.suffix || ''
        if (reduce) {
          el.textContent = formatCount(target, dec, suffix)
          return
        }
        const obj = { v: 0 }
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () =>
            gsap.to(obj, {
              v: target,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = formatCount(obj.v, dec, suffix)
              },
            }),
        })
      })

      if (reduce) return

      // --- reveal ---
      gsap.set('.reveal', { opacity: 0, y: 32 })
      ScrollTrigger.batch('.reveal', {
        start: 'top 88%',
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
      })

      // --- parallax ---
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0')
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [])
}
