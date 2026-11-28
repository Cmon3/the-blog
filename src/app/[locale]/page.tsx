import Link from 'next/link'
import type { Metadata } from 'next'
import { localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { site } from '@/content/site'
import { about, personal } from '@/content/personal'
import { getFeaturedProjects } from '@/content/projects'
import { getPosts } from '@/lib/posts'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import Avatar from '@/components/Avatar'
import ButtonLink from '@/components/ButtonLink'
import ProjectGrid from '@/components/ProjectGrid'
import PostCard from '@/components/PostCard'
import ContactForm from '@/components/ContactForm'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  return pageMetadata({
    locale,
    path: '/',
    // Absolute: the home title skips the "%s · cmonworks" template.
    title: {
      absolute: PERSONAL_PORTFOLIO_ENABLED ? personal.homeTitle[locale] : site.homeTitle[locale],
    },
    description: PERSONAL_PORTFOLIO_ENABLED ? personal.homeDescription[locale] : dict.meta.homeDescription,
  })
}

const h2 = 'text-2xl font-semibold tracking-tight'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)

  if (!PERSONAL_PORTFOLIO_ENABLED) {
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

    return (
      <>
        <section className="pt-10 sm:pt-20">
          <Container>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {site.domain} · {site.labLabel[locale]}
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{site.brand}</h1>
              <p className="mt-2 text-lg text-muted">{site.subtitle[locale]}</p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{site.tagline[locale]}</p>
            </div>
            <div className="accent-line mt-8 w-16 rounded-full" aria-hidden="true" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#productos">{dict.home.ctaProjects}</ButtonLink>
              <ButtonLink href="#contacto" variant="secondary">
                {dict.home.ctaContact}
              </ButtonLink>
            </div>
          </Container>
        </section>

        <section id="productos" className="mt-16 sm:mt-24" aria-labelledby="projects-heading">
          <Container>
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline sm:gap-4">
              <div>
                <h2 id="projects-heading" className={h2}>
                  {dict.home.projectsTitle}
                </h2>
                <p className="mt-1 text-sm text-muted">{dict.home.projectsSubtitle}</p>
              </div>
              <Link
                href={localePath(locale, '/projects')}
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
              >
                {dict.home.projectsAll}
              </Link>
            </div>
            <ProjectGrid projects={getFeaturedProjects()} locale={locale} dict={dict} />
          </Container>
        </section>

        <section className="mt-16 sm:mt-24" aria-labelledby="behind-heading">
          <Container narrow>
            <h2 id="behind-heading" className={h2}>
              {dict.home.behindTitle}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{site.behind[locale]}</p>
          </Container>
        </section>

        <section id="contacto" className="mt-16 sm:mt-24" aria-labelledby="contact-heading">
          <Container narrow>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 id="contact-heading" className={h2}>
                {dict.home.contactTitle}
              </h2>
              <p className="mt-2 text-muted">{dict.home.contactText}</p>
              <div className="mt-6">
                <ContactForm locale={locale} dict={dict.contact} accessKey={accessKey} idPrefix="home-contact" />
              </div>
            </div>
          </Container>
        </section>
      </>
    )
  }

  const posts = (await getPosts(locale)).slice(0, 3)
  const tagline = personal.tagline?.[locale]

  return (
    <>
      <section className="pt-10 sm:pt-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Avatar size={96} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {site.domain} · {site.labLabel[locale]}
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{personal.name}</h1>
              <p className="mt-2 text-lg text-muted">
                {personal.role[locale]} · {site.location[locale]}
              </p>
              {tagline && <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{tagline}</p>}
            </div>
          </div>
          <div className="accent-line mt-8 w-16 rounded-full" aria-hidden="true" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, '/projects')}>{dict.home.ctaProjects}</ButtonLink>
            <ButtonLink href={localePath(locale, '/contact')} variant="secondary">
              {dict.home.ctaContact}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section id="laboratorio" className="mt-16 sm:mt-24" aria-labelledby="projects-heading">
        <Container>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <div>
              <h2 id="projects-heading" className={h2}>
                {dict.home.projectsTitle}
              </h2>
              <p className="mt-1 text-sm text-muted">{dict.home.projectsSubtitle}</p>
            </div>
            <Link
              href={localePath(locale, '/projects')}
              className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
            >
              {dict.home.projectsAll}
            </Link>
          </div>
          <ProjectGrid projects={getFeaturedProjects()} locale={locale} dict={dict} />
        </Container>
      </section>

      <section className="mt-16 sm:mt-24" aria-labelledby="about-heading">
        <Container narrow>
          <h2 id="about-heading" className={h2}>
            {dict.home.aboutTitle}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{about.intro[locale][0]}</p>
          <Link
            href={localePath(locale, '/about')}
            className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
          >
            {dict.home.aboutMore}
          </Link>
        </Container>
      </section>

      {posts.length > 0 && (
        <section className="mt-16 sm:mt-24" aria-labelledby="blog-heading">
          <Container>
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2 id="blog-heading" className={h2}>
                {dict.home.blogTitle}
              </h2>
              <Link
                href={localePath(locale, '/blog')}
                className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
              >
                {dict.home.blogAll}
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} locale={locale} draftLabel={dict.blog.draft} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="mt-16 sm:mt-24" aria-labelledby="contact-heading">
        <Container>
          <div className="rounded-2xl border border-line bg-surface p-6 text-center sm:p-10">
            <h2 id="contact-heading" className={h2}>
              {dict.home.contactTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-muted">{dict.home.contactText}</p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href={localePath(locale, '/contact')}>{dict.home.ctaContact}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
