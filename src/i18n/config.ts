// Single source of truth for locales. Spanish is the default and lives at the
// site root; every other locale gets a URL prefix (/en/...).
export const locales = ['es', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'es'

export function isLocale(x: string): x is Locale {
  return (locales as readonly string[]).includes(x)
}

/**
 * Builds a public URL for a locale: localePath('es', '/posts') -> '/posts',
 * localePath('en', '/posts') -> '/en/posts', localePath('en', '/') -> '/en'.
 */
export function localePath(locale: Locale, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) return p
  return p === '/' ? `/${locale}` : `/${locale}${p}`
}

/** Removes a leading /es or /en so a pathname can be compared or re-prefixed. */
export function stripLocale(pathname: string): string {
  for (const l of locales) {
    if (pathname === `/${l}`) return '/'
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1)
  }
  return pathname
}
