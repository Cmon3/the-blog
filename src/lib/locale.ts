import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'

/**
 * Validates the [locale] route param. In Next 16 `params` is a Promise, and
 * the value arrives as a plain string, so we narrow it to `Locale` here
 * (or 404) instead of repeating the check in every page.
 */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}
