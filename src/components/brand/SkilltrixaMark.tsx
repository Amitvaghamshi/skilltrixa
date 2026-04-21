import { useId } from 'react'

/**
 * Skilltrixa mark — gradient tile with growth bars + spark (skills → outcomes).
 * Vector-only; no external image.
 */
type Props = {
  className?: string
}

export function SkilltrixaMark({ className = 'h-11 w-11' }: Props) {
  const uid = useId().replace(/:/g, '')
  const gradId = `stx-g-${uid}`
  const shineId = `stx-s-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7dd3fc" />
          <stop offset="0.45" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id={shineId} x1="10" y1="6" x2="30" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#${gradId})`} />
      <rect x="1" y="1" width="46" height="46" rx="13" fill="none" stroke={`url(#${shineId})`} strokeWidth="1" />
      <rect x="14" y="28" width="10" height="3.5" rx="1.75" fill="white" fillOpacity="0.96" />
      <rect x="14" y="22" width="16" height="3.5" rx="1.75" fill="white" fillOpacity="0.93" />
      <rect x="14" y="16" width="22" height="3.5" rx="1.75" fill="white" fillOpacity="0.9" />
      <circle cx="34" cy="13" r="4" fill="white" fillOpacity="0.98" />
      <path
        d="M26 17.5 Q30 14 33 13.5"
        stroke="white"
        strokeOpacity="0.4"
        strokeWidth="1.25"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
