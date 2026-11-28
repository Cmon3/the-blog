import Image from 'next/image'
import { personal } from '@/content/personal'

/**
 * Profile picture (used only when PERSONAL_PORTFOLIO=true).
 * While `personal.photo` is null it renders the initials; as soon as the owner
 * sets the path in personal.ts the photo replaces them.
 */
export default function Avatar({ size = 96 }: { size?: number }) {
  const initials = personal.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (personal.photo) {
    return (
      <Image
        src={personal.photo}
        alt={personal.name}
        width={size}
        height={size}
        priority
        className="rounded-full object-cover ring-1 ring-line"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={personal.name}
      className="flex shrink-0 items-center justify-center rounded-full bg-accent-soft font-semibold tracking-tight text-accent ring-1 ring-line"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials}
    </div>
  )
}
