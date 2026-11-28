import type { Metadata } from 'next'
import { getDictionary } from '@/i18n/dictionaries'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import ContactForm from '@/components/ContactForm'
import SocialLinks from '@/components/SocialLinks'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/contact', title: meta.contactTitle, description: meta.contactDescription })
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  // Read on the server and passed down as a prop: the page is static, so the
  // value is baked in at build time. Public by design (see ContactForm).
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

  return (
    <Container narrow className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.contact.title}</h1>
      <p className="mt-3 text-muted">{dict.contact.intro}</p>
      <div className="accent-line mt-6 w-16 rounded-full" aria-hidden="true" />

      <div className="mt-8">
        {accessKey ? (
          <ContactForm locale={locale} dict={dict.contact} accessKey={accessKey} />
        ) : (
          <p role="status" className="rounded-xl border border-line bg-surface p-5 text-muted">
            {dict.contact.missingKey}
          </p>
        )}
      </div>

      <div className="mt-12 border-t border-line pt-6">
        <p className="text-sm text-muted">{dict.contact.elsewhere}</p>
        <SocialLinks dict={dict} className="mt-1" />
      </div>
    </Container>
  )
}
