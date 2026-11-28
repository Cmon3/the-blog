import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import type { Project } from '@/content/types'
import ProjectCard from './ProjectCard'

/**
 * First project (the lead lab MVP, e.g. Visibia) gets the large card across
 * the full width; the rest share a responsive grid below it. Order = array
 * order in src/content/projects.ts, so the owner controls prominence from there.
 */
export default function ProjectGrid({
  projects,
  locale,
  dict,
}: {
  projects: Project[]
  locale: Locale
  dict: Dictionary
}) {
  const [main, ...rest] = projects
  if (!main) return null
  return (
    <div className="space-y-4 sm:space-y-6">
      <ProjectCard project={main} locale={locale} dict={dict} featured />
      {rest.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  )
}
