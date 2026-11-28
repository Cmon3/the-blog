import type { Metadata } from 'next'
import { defaultLocale, localePath, locales, type Locale } from '@/i18n/config'
import { site } from '@/content/site'
import { personal } from '@/content/personal'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'

/**
 * Public origin of the site, used for canonical URLs, hreflang, the sitemap
 * and Open Graph. Set NEXT_PUBLIC_SITE_URL in production; defaults to cmonworks.com.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cmonworks.com').replace(/\/+$/, '')

const OG_LOCALE: Record<Locale, string> = { es: 'es_ES', en: 'en_GB' }

export function getSiteName(): string {
  return PERSONAL_PORTFOLIO_ENABLED ? `${site.brand} · ${personal.name}` : site.brand
}

/**
 * Per-page metadata with localized canonical + hreflang alternates.
 * - `path` is locale-less ('/projects/escaque'); the helper prefixes it.
 * - `alternateLocales` lists the locales where the same page exists. It is
 *   all of them for static pages, but blog posts can have different slugs
 *   (or be missing) per language, so they pass only the locales that exist
 *   (an hreflang pointing at a 404 is worse than none).
 * Relative URLs are resolved against `metadataBase` set in the root layout.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  alternateLocales = locales,
  type = 'website',
}: {
  locale: Locale
  path: string
  title: string | { absolute: string }
  description: string
  alternateLocales?: readonly Locale[]
  type?: 'website' | 'article'
}): Metadata {
  const languages: Record<string, string> = {}
  for (const l of alternateLocales) languages[l] = localePath(l, path)
  // x-default = the page for users whose language matches neither (Spanish).
  if (alternateLocales.includes(defaultLocale)) languages['x-default'] = localePath(defaultLocale, path)

  // Explicit image URL: a page-level `openGraph` object replaces the
  // file-based opengraph-image from the layout, so we point at it ourselves.
  // /opengraph-image (es) and /en/opengraph-image are clean public URLs;
  // the auto-generated tag would be /es/..., which the proxy redirects.
  const resolvedTitle = typeof title === 'string' ? title : title.absolute
  const siteName = getSiteName()
  const image = { url: localePath(locale, '/opengraph-image'), width: 1200, height: 630, alt: siteName }

  return {
    title,
    description,
    alternates: { canonical: localePath(locale, path), languages },
    openGraph: {
      type,
      url: localePath(locale, path),
      title: resolvedTitle,
      description,
      siteName,
      locale: OG_LOCALE[locale],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: resolvedTitle, description, images: [image.url] },
  }
}
