/** Page-width wrapper: one place to change the content width and side gutters. */
export default function Container({
  children,
  className = '',
  narrow = false,
}: {
  children: React.ReactNode
  className?: string
  /** Narrow column (reading width) for prose-like pages. */
  narrow?: boolean
}) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-6 ${narrow ? 'max-w-2xl' : 'max-w-5xl'} ${className}`}>
      {children}
    </div>
  )
}
