import Image from 'next/image'
import { site } from '@/content/site'

/**
 * Profile picture. While `site.photo` is null it renders the initials ("SL");
 * as soon as the owner sets the path in site.ts the photo replaces them.
 */
export default function Avatar({ size = 96 }: { size?: number }) {
  const initials = site.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (site.photo) {
    return (
      <Image
        src={site.photo}
        alt={site.name}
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
      aria-label={site.name}
      className="flex shrink-0 items-center justify-center rounded-full bg-accent-soft font-semibold tracking-tight text-accent ring-1 ring-line"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials}
    </div>
  )
}
