import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales } from '@/i18n/config'

/**
 * Locale routing (Next 16 "proxy", formerly middleware).
 *
 * Pages live under app/[locale]/..., but the default locale (es) should have
 * clean URLs. So:
 *  - /es/...  -> REDIRECT to /...   (one canonical URL per page, good for SEO)
 *  - /en/...  -> pass through
 *  - /...     -> REWRITE to /es/... (the browser keeps the clean URL; only the
 *                internal route changes, so no extra round trip is needed)
 * Redirect is for URLs we want to change in the address bar; rewrite is for
 * mapping a public URL onto a different internal route.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const hasPrefix = (l: string) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)

  if (hasPrefix(defaultLocale)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  if (locales.some(hasPrefix)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Skip Next internals, API routes and anything that looks like a file
  // (has an extension: favicon.ico, logo.svg, robots.txt...).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
