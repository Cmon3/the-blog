import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import type { Project } from '@/content/types'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import StatusBadge from './StatusBadge'
import StackChips from './StackChips'
import ButtonLink from './ButtonLink'

/**
 * Project card. `featured` is the big variant used for the main project.
 * The whole card is clickable through a "stretched link" (the title's ::after
 * covers the card) instead of wrapping everything in <a>: that keeps the
 * "Try it" button a valid, separate link (no nested anchors).
 *
 * Technical stack chips are only rendered when PERSONAL_PORTFOLIO_ENABLED is true.
 */
export default function ProjectCard({
  project,
  locale,
  dict,
  featured = false,
}: {
  project: Project
  locale: Locale
  dict: Dictionary
  featured?: boolean
}) {
  const demo = !project.privateData ? project.links?.demo : undefined
  const demoHost = demo ? demo.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : undefined
  return (
    <article
      className={`group relative flex flex-col rounded-2xl border bg-surface transition-colors hover:border-accent ${
        featured ? 'border-accent/40 p-6 sm:p-8' : 'border-line p-5'
      }`}
    >
      {featured && <div className="accent-line absolute inset-x-6 top-0 rounded-b sm:inset-x-8" aria-hidden="true" />}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} label={dict.status[project.status]} />
          {project.kind && (
            <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
              {dict.kind[project.kind]}
            </span>
          )}
        </div>
        <span className="text-xs text-muted">{project.year}</span>
      </div>
      <h3 className={`font-semibold tracking-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
        <Link
          href={localePath(locale, `/projects/${project.slug}`)}
          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-accent"
        >
          {project.name}
        </Link>
      </h3>
      <p className={`mt-2 text-muted ${featured ? 'text-base sm:text-lg' : 'text-sm'}`}>{project.tagline[locale]}</p>
      {featured && <p className="mt-4 hidden text-sm leading-relaxed text-muted sm:block">{project.description[locale]}</p>}
      {PERSONAL_PORTFOLIO_ENABLED && (
        <div className="mt-5">
          <StackChips items={project.stack} limit={featured ? 6 : 4} />
        </div>
      )}
      {demo && (
        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-4">
          <ButtonLink href={demo} external externalNote={dict.common.externalLink}>
            {dict.common.tryIt}
          </ButtonLink>
          {demoHost && <span className="text-xs font-medium text-muted">{demoHost}</span>}
        </div>
      )}
    </article>
  )
}
