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

const inter = Inter({ subsets: ['latin'] })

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
  return { title: dict.meta.title, description: dict.meta.description }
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
    <html lang={locale}>
      <body className={inter.className}>
        <Header locale={locale} dict={dict.nav} />
        <main className="min-h-screen bg-white">{children}</main>
        <Footer locale={locale} dict={dict.footer} />
      </body>
    </html>
  )
}
