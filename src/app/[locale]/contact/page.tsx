import { notFound } from 'next/navigation'
import ContactPage from '@/components/ContactPage'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// Server wrapper: the form itself is a client component, so the dictionary is
// resolved here and passed down as props.
export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <ContactPage locale={locale} dict={getDictionary(locale).contact} />
}
