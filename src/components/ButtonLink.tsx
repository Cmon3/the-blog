import Link from 'next/link'

type Props = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  /** External links open in a new tab with rel=noopener (no window.opener leak). */
  external?: boolean
  /** Text for screen readers when the link opens a new tab. */
  externalNote?: string
  className?: string
}

// min-h-11 = 44px: the minimum comfortable tap target on mobile.
const base =
  'inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors'
const variants = {
  primary: 'bg-accent text-accent-on hover:bg-accent-hover',
  secondary: 'border border-line bg-surface text-fg hover:border-accent hover:text-accent',
}

export default function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
  externalNote,
  className = '',
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        {externalNote && <span className="sr-only"> {externalNote}</span>}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
