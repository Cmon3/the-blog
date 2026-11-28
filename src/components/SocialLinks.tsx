import type { Dictionary } from '@/i18n/dictionaries'
import { site } from '@/content/site'

/** GitHub + LinkedIn text links (no email on the site, by design). */
export default function SocialLinks({ dict, className = '' }: { dict: Dictionary; className?: string }) {
  const items = [
    { href: site.links.github, label: dict.common.github },
    { href: site.links.linkedin, label: dict.common.linkedin },
  ]
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}>
      {items.map((i) => (
        <li key={i.href}>
          <a
            href={i.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:text-accent-hover hover:underline"
          >
            {i.label}
            <span className="sr-only"> {dict.common.externalLink}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
