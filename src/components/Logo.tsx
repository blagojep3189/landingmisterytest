import { useId } from 'react'

type LogoProps = {
  className?: string
  title?: string
}

/**
 * Moderan "MisteryBox" znak: kutija sa upitnikom (?) u brend bojama.
 * Za 1:1 brend, zameni originalnim fajlom u /public i koristi <img>.
 */
export default function Logo({ className = '', title = 'MisteryBox Srbija' }: LogoProps) {
  const uid = useId().replace(/:/g, '')
  const g = `lg-${uid}`

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3c04a" />
          <stop offset="0.5" stopColor="#a8851f" />
          <stop offset="1" stopColor="#7a6200" />
        </linearGradient>
      </defs>

      {/* kutija */}
      <rect x="14" y="20" width="72" height="66" rx="15" fill={`url(#${g})`} stroke="#5c4a00" strokeWidth="2.5" />
      {/* poklopac + šav */}
      <path d="M14 39 H86" stroke="#5c4a00" strokeWidth="2.5" opacity="0.55" />
      <path d="M50 39 V86" stroke="#5c4a00" strokeWidth="1.5" opacity="0.18" />
      {/* upitnik */}
      <text
        x="50"
        y="65"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="40"
        fill="#ffffff"
      >
        ?
      </text>
      {/* iskra */}
      <path d="M79 11 l2.1 4.8 4.8 2.1 -4.8 2.1 -2.1 4.8 -2.1 -4.8 -4.8 -2.1 4.8 -2.1 z" fill="#e3c04a" />
    </svg>
  )
}
