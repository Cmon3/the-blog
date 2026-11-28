/**
 * Root layout (lives inside [locale] so <html lang> can follow the locale).
 * Wraps every page with Header and Footer.
 */

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Inter } from 'next/font/google'
import '../globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { isLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { site } from '@/content/site'
import { SITE_URL } from '@/lib/seo'

// One typeface only (Inter): sober, very legible on mobile, and a single
// variable font file keeps the page fast. Hierarchy comes from size/weight.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

// Pre-render every locale at build time so pages stay fully static.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  return {
    // Relative URLs in canonical/hreflang/OG are resolved against this.
    metadataBase: new URL(SITE_URL),
    title: { default: site.homeTitle[locale], template: `%s · ${site.brand}` },
    description: dict.meta.homeDescription,
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  // In Next 15+/16 `params` is a Promise and must be awaited.
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)

  return (
    <html lang={locale} className={inter.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        {/* First tab stop: lets keyboard users skip the header navigation. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-on"
        >
          {dict.common.skip}
        </a>
        <Header locale={locale} dict={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  )
}
