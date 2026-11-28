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
  // TODO(legal): contenido pendiente de revisión legal (RGPD/LSSI)
  return (
    <Container narrow className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.privacy.title}</h1>
      <p className="mt-6 rounded-xl border border-dashed border-line p-5 text-muted" role="note">
        {dict.privacy.notice}
      </p>
      <div className="mt-8">
        <ButtonLink href={localePath(locale, '/')} variant="secondary">
          {dict.privacy.back}
        </ButtonLink>
      </div>
    </Container>
  )
}
