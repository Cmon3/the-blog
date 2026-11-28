'use client' // reads the URL to pick the language (not-found.tsx gets no params)

import { usePathname } from 'next/navigation'
import { defaultLocale, localePath, locales, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import ButtonLink from './ButtonLink'
import Container from './Container'

export default function NotFoundContent({ dicts }: { dicts: Record<Locale, Dictionary['notFound']> }) {
  const pathname = usePathname()
  // Works for /en/x (browser URL) and /es/x (internal rewritten URL) alike.
  const locale =
    locales.find((l) => l !== defaultLocale && (pathname === `/${l}` || pathname.startsWith(`/${l}/`))) ?? defaultLocale
  const dict = dicts[locale]
  return (
    <Container narrow className="py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.title}</h1>
      <p className="mt-4 text-muted">{dict.text}</p>
      <div className="mt-8 flex justify-center">
        <ButtonLink href={localePath(locale, '/')}>{dict.back}</ButtonLink>
      </div>
    </Container>
  )
}
