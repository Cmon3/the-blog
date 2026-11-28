import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { about } from '@/content/personal'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import StackChips from '@/components/StackChips'
import SocialLinks from '@/components/SocialLinks'
import ButtonLink from '@/components/ButtonLink'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  if (!PERSONAL_PORTFOLIO_ENABLED) return {}
  const locale = await resolveLocale(params)
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/about', title: meta.aboutTitle, description: meta.aboutDescription })
}

const h2 = 'text-xl font-semibold tracking-tight'

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  if (!PERSONAL_PORTFOLIO_ENABLED) notFound()
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)

  return (
    <Container narrow className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.about.title}</h1>
      <div className="accent-line mt-6 w-16 rounded-full" aria-hidden="true" />

      <div className="mt-8 space-y-5 leading-relaxed">
        {about.intro[locale].map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section className="mt-14" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className={h2}>
          {dict.about.timeline}
        </h2>
        <ol className="mt-6 space-y-8 border-l border-line pl-6">
          {about.timeline.map((stage) => {
            // A period ending in "–" means "still ongoing": append "hoy"/"now".
            const period = stage.period.trimEnd().endsWith('–')
              ? `${stage.period.trimEnd()} ${dict.common.now}`
              : stage.period
            return (
              <li key={stage.period} className="relative">
                <span
                  className="absolute -left-[1.8125rem] top-2 h-2 w-2 rounded-full bg-accent ring-4 ring-bg"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-muted">{period}</p>
                <h3 className="mt-1 text-lg font-semibold">{stage.title[locale]}</h3>
                <p className="mt-2 leading-relaxed text-muted">{stage.text[locale]}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mt-14" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className={h2}>
          {dict.about.skills}
        </h2>
        <div className="mt-6 space-y-5">
          {about.skills.map((g) => (
            <div key={g.group.es}>
              <h3 className="mb-2 text-sm font-medium text-muted">{g.group[locale]}</h3>
              <StackChips items={g.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="languages-heading">
        <h2 id="languages-heading" className={h2}>
          {dict.about.languages}
        </h2>
        <ul className="mt-4 space-y-1 text-muted">
          {about.languages[locale].map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <p className="mt-14 leading-relaxed text-muted">{about.offline[locale]}</p>

      <section className="mt-14" aria-labelledby="elsewhere-heading">
        <h2 id="elsewhere-heading" className={h2}>
          {dict.about.elsewhere}
        </h2>
        <SocialLinks dict={dict} className="mt-2" />
        <div className="mt-6">
          <ButtonLink href={localePath(locale, '/contact')}>{dict.about.contactCta}</ButtonLink>
        </div>
      </section>
    </Container>
  )
}
