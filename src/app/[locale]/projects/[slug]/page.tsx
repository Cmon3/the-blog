import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { localePath, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getProjectBySlug, getProjects } from '@/content/projects'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import StatusBadge from '@/components/StatusBadge'
import StackChips from '@/components/StackChips'
import ProjectLinks from '@/components/ProjectLinks'

type Props = { params: Promise<{ locale: string; slug: string }> }

// Unknown slugs are treated as unmatched URLs, which Next answers with our
// localized global-not-found page (a notFound() thrown from a page under the
// dynamic [locale] root layout falls back to a bare client-side shell).
export const dynamicParams = false

// Every project x every locale is pre-rendered at build time.
export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects().map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return pageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: project.name,
    description: project.tagline[locale],
  })
}

export default async function ProjectPage({ params }: Props) {
  const locale = await resolveLocale(params)
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  const dict = getDictionary(locale)

  const points = PERSONAL_PORTFOLIO_ENABLED ? project.highlights[locale] : project.features[locale]
  const pointsHeading = PERSONAL_PORTFOLIO_ENABLED ? dict.projects.highlights : dict.projects.features

  return (
    <Container narrow className="pt-8 sm:pt-12">
      <Link
        href={localePath(locale, '/projects')}
        className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
      >
        ← {dict.projects.all}
      </Link>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} label={dict.status[project.status]} />
          {project.kind && (
            <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
              {dict.kind[project.kind]}
            </span>
          )}
          <span className="text-sm text-muted">
            {dict.projects.year} {project.year}
          </span>
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
        <p className="mt-3 text-lg text-muted">{project.tagline[locale]}</p>
        <div className="accent-line mt-6 w-16 rounded-full" aria-hidden="true" />
      </header>

      {project.cover && (
        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={project.cover}
            alt={`${dict.projects.coverAlt} ${project.name}`}
            fill
            sizes="(min-width: 672px) 672px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      )}

      <p className="mt-8 leading-relaxed">{project.description[locale]}</p>

      <div className="mt-6">
        <ProjectLinks project={project} locale={locale} dict={dict} />
        {project.privateData && <p className="mt-3 text-sm text-muted">{dict.projects.privateNote}</p>}
      </div>

      {points.length > 0 && (
        <section className="mt-12" aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="text-xl font-semibold tracking-tight">
            {pointsHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {points.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed text-muted">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {PERSONAL_PORTFOLIO_ENABLED && (
        <section className="mt-12" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-xl font-semibold tracking-tight">
            {dict.projects.stack}
          </h2>
          <div className="mt-4">
            <StackChips items={project.stack} />
          </div>
        </section>
      )}
    </Container>
  )
}
