import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import type { Project } from '@/content/types'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import ButtonLink from './ButtonLink'

/**
 * Action buttons for a project. Rules (from the owner):
 * - "Try it" only when links.demo exists AND the project is not privateData
 *   (private apps never expose a live instance, even if a URL slips in).
 * - "Code" only when links.repo exists AND PERSONAL_PORTFOLIO_ENABLED is true.
 */
export default function ProjectLinks({
  project,
  locale,
  dict,
}: {
  project: Project
  locale: Locale
  dict: Dictionary
}) {
  const demo = !project.privateData ? project.links?.demo : undefined
  const repo = PERSONAL_PORTFOLIO_ENABLED ? project.links?.repo : undefined
  const other = project.links?.other ?? []
  if (!demo && !repo && other.length === 0) return null
  const note = dict.common.externalLink
  return (
    <div className="flex flex-wrap gap-3">
      {demo && (
        <ButtonLink href={demo} external externalNote={note}>
          {dict.common.tryIt}
        </ButtonLink>
      )}
      {repo && (
        <ButtonLink href={repo} variant="secondary" external externalNote={note}>
          {dict.common.repo}
        </ButtonLink>
      )}
      {other.map((l) => (
        <ButtonLink key={l.url} href={l.url} variant="secondary" external externalNote={note}>
          {l.label[locale]}
        </ButtonLink>
      ))}
    </div>
  )
}
