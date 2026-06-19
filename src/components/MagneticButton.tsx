import { useRef, type ReactNode } from 'react'
import { scrollToId } from '../lib/scroll'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'soft'
  className?: string
  onActivate?: () => void
}

/** Magnetic + skeuomorphic dugme. Za #anchor href koristi Lenis glatko skrolovanje. */
export default function MagneticButton({ href, children, variant = 'primary', className = '', onActivate }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e: React.MouseEvent) => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25
    const y = (e.clientY - (r.top + r.height / 2)) * 0.4
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }
  const onClick = (e: React.MouseEvent) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      onActivate?.()
      scrollToId(href)
    }
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full will-change-transform transition-transform duration-200 cursor-pointer ${
        variant === 'soft' ? 'btn-skeu-soft' : 'btn-skeu'
      } ${className}`}
    >
      {children}
    </a>
  )
}
