import type { ReactNode } from 'react'

type IconProps = { className?: string }

function Stroke({ className, sw = 1.8, children }: IconProps & { sw?: number; children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function Fill({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  )
}

export const CheckIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={2}>
    <path d="M5 13l4 4L19 7" />
  </Stroke>
)

export const ItemsIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={2}>
    <path d="M20 7h-9M14 17H5" />
    <circle cx="17" cy="17" r="3" />
    <circle cx="7" cy="7" r="3" />
  </Stroke>
)

export const TruckIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </Stroke>
)

export const CardIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <rect x="2" y="6" width="20" height="13" rx="2" />
    <path d="M2 10h20" />
  </Stroke>
)

export const StarIcon = ({ className }: IconProps) => (
  <Fill className={className}>
    <path d="M12 2l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 15.9 6.8 18l1-5.8L3.6 8.1l5.8-.8z" />
  </Fill>
)

export const SparkleIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" />
  </Stroke>
)

export const CoinIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </Stroke>
)

export const GiftIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="M20 12v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8" />
    <path d="M2 7h20v5H2z" />
    <path d="M12 21V7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </Stroke>
)

export const ToyIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4M8 21v-4M16 21v-4" />
  </Stroke>
)

export const HomeIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M9 22V12h6v10" />
  </Stroke>
)

export const DeviceIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <path d="M12 18h.01" />
  </Stroke>
)

export const KitchenIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="M3 11h18M5 11V7a2 2 0 0 1 2-2M9 5V3M15 5V3M19 11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2" />
  </Stroke>
)

export const WrenchIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={1.7}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </Stroke>
)

export const CursorIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M9 11.5 4.5 7 9 2.5" />
    <path d="M4.5 7H15a5 5 0 0 1 5 5a5 5 0 0 1-5 5H8" />
  </Stroke>
)

export const PackageIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
  </Stroke>
)

export const ChevronDownIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={2}>
    <path d="M6 9l6 6 6-6" />
  </Stroke>
)

export const ArrowDownIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M12 5v14M5 12l7 7 7-7" />
  </Stroke>
)

export const BurstIcon = ({ className }: IconProps) => (
  <Stroke className={className} sw={2}>
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </Stroke>
)

export const MailIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </Stroke>
)

export const PhoneIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </Stroke>
)

export const PinIcon = ({ className }: IconProps) => (
  <Stroke className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </Stroke>
)

export const InstagramIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const FacebookIcon = ({ className }: IconProps) => (
  <Fill className={className}>
    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
  </Fill>
)

export const TiktokIcon = ({ className }: IconProps) => (
  <Fill className={className}>
    <path d="M16 3c.3 2.1 1.7 3.8 3.8 4.1v3c-1.4 0-2.7-.4-3.8-1.1v6.2c0 3.2-2.6 5.8-5.8 5.8S4.4 18.4 4.4 15.2 7 9.4 10.2 9.4c.3 0 .6 0 .9.1v3.1c-.3-.1-.6-.2-.9-.2-1.5 0-2.7 1.2-2.7 2.7s1.2 2.7 2.7 2.7 2.8-1.2 2.8-2.7V3h3z" />
  </Fill>
)
