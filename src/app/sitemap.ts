import type { MetadataRoute } from 'next'
import { localePath, locales, type Locale } from '@/i18n/config'
import { getProjects } from '@/content/projects'
import { getPosts } from '@/lib/posts'
import { SITE_URL } from '@/lib/seo'

const STATIC_PATHS = ['/', '/projects', '/blog', '/about', '/contact', '/privacy']

const abs = (locale: Locale, path: string) => `${SITE_URL}${localePath(locale, path)}`

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Pages that exist in every language declare their hreflang siblings.
  const withAlternates = (path: string) => ({
    languages: Object.fromEntries(locales.map((l) => [l, abs(l, path)])),
  })

  const entries: MetadataRoute.Sitemap = []
  for (const path of [...STATIC_PATHS, ...getProjects().map((p) => `/projects/${p.slug}`)]) {
    for (const locale of locales) {
      entries.push({ url: abs(locale, path), alternates: withAlternates(path) })
    }
  }
  // Posts: slugs may differ between languages, so no hreflang alternates here.
  for (const locale of locales) {
    for (const post of await getPosts(locale)) {
      entries.push({ url: abs(locale, `/blog/${post.slug}`), lastModified: post.date })
    }
  }
  return entries
}
