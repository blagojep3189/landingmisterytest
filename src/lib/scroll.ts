import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/** Inicijalizuje Lenis smooth scroll i povezuje ga sa GSAP ScrollTrigger-om. */
export function initLenis(): (() => void) | void {
  if (typeof window === 'undefined') return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || lenis) return

  lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)

  const raf = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function getLenis() {
  return lenis
}

/** Glatko skrolovanje do #id (Lenis ako je aktivan, u suprotnom native). */
export function scrollToId(target: string) {
  const el = document.querySelector(target)
  if (!el) return
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -70 })
  else (el as HTMLElement).scrollIntoView({ behavior: 'smooth' })
}
