import type { Metadata } from 'next'
import { localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import ButtonLink from '@/components/ButtonLink'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/privacy', title: meta.privacyTitle, description: meta.privacyDescription })
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)

  return (
    <Container narrow className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.privacy.title}</h1>
      <p className="mt-2 text-sm text-muted">{dict.privacy.updated}</p>
      <div className="accent-line mt-6 w-16 rounded-full" aria-hidden="true" />

      <p className="mt-8 leading-relaxed">{dict.privacy.intro}</p>

      <div className="mt-10 space-y-8">
        {dict.privacy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold tracking-tight">{section.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12">
        <ButtonLink href={localePath(locale, '/')} variant="secondary">
          {dict.privacy.back}
        </ButtonLink>
      </div>
    </Container>
  )
}
