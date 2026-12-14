import { cn } from '@/lib/utils'

/** DawraLab mark: a closed circuit, a central signal wave and connection nodes. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={cn('shrink-0', className)} aria-hidden="true">
      <circle cx="64" cy="64" r="56" fill="#0F140F" stroke="#C9A227" strokeWidth="5" />
      <circle cx="64" cy="64" r="35" fill="none" stroke="#1A2E1A" strokeWidth="9" />
      <path d="M29 64h17l9-15 17 30 10-15h17" fill="none" stroke="#E8DCC3" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="64" r="6" fill="#C9A227" /><circle cx="99" cy="64" r="6" fill="#C9A227" /><circle cx="64" cy="29" r="5" fill="#C9A227" />
    </svg>
  )
}
