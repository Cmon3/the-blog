import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, locales, stripLocale } from '@/i18n/config'
import { isPersonalRoute, PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'

/**
 * Locale routing (Next 16 "proxy", formerly middleware).
 *
 * Pages live under app/[locale]/..., but the default locale (es) should have
 * clean URLs. So:
 *  - /es/...  -> REDIRECT to /...   (one canonical URL per page, good for SEO)
 *  - /en/...  -> pass through
 *  - /...     -> REWRITE to /es/... (the browser keeps the clean URL; only the
 *                internal route changes, so no extra round trip is needed)
 *
 * When `PERSONAL_PORTFOLIO` is not enabled (default), personal portfolio routes
 * (/about, /blog, /blog/* in any locale) are rewritten to an unmatched internal
 * route so Next serves the localized 404 page with HTTP 404.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const hasPrefix = (l: string) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)

  if (hasPrefix(defaultLocale)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  if (!PERSONAL_PORTFOLIO_ENABLED && isPersonalRoute(stripLocale(pathname))) {
    const url = request.nextUrl.clone()
    // Two-segment unmatched path so it does not match /[locale] and renders global-not-found.tsx with HTTP 404.
    url.pathname = '/__disabled__/404'
    return NextResponse.rewrite(url)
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
