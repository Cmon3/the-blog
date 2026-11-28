import type { Metadata } from 'next'
import { getDictionary } from '@/i18n/dictionaries'
import { getProjects } from '@/content/projects'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import ProjectGrid from '@/components/ProjectGrid'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/projects', title: meta.projectsTitle, description: meta.projectsDescription })
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return (
    <Container className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.projects.title}</h1>
      <p className="mt-3 max-w-xl text-muted">{dict.projects.intro}</p>
      <div className="mt-10">
        <ProjectGrid projects={getProjects()} locale={locale} dict={dict} />
      </div>
    </Container>
  )
}
