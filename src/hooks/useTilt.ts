import { useCallback, useRef } from 'react'

/**
 * Interaktivni 3D tilt kartice na pokret miša + praćenje pozicije kursora
 * (CSS varijable --mx/--my za glow). Perspektiva je ugrađena u sam transform
 * pa radi nezavisno od roditelja.
 */
export function useTilt(max = 10) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduce) return
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * max}deg) rotateX(${-(py - 0.5) * max}deg) translateY(-4px)`
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    },
    [max, reduce],
  )

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
    el.style.removeProperty('--mx')
    el.style.removeProperty('--my')
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
