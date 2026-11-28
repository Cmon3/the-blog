import type { Dictionary } from '@/i18n/dictionaries'
import { personal } from '@/content/personal'

/** GitHub + LinkedIn text links (used only when PERSONAL_PORTFOLIO=true). */
export default function SocialLinks({ dict, className = '' }: { dict: Dictionary; className?: string }) {
  const items = [
    { href: personal.links.github, label: dict.common.github },
    { href: personal.links.linkedin, label: dict.common.linkedin },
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
