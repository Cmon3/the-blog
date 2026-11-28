import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { site } from '@/content/site'
import { personal } from '@/content/personal'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import Container from './Container'
import SocialLinks from './SocialLinks'

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-24 border-t border-line">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.brand}
          {PERSONAL_PORTFOLIO_ENABLED ? ` · ${personal.name}` : ''}. {dict.footer.rights}
        </p>
        <nav aria-label={dict.footer.social} className="flex flex-wrap items-center gap-x-5">
          {PERSONAL_PORTFOLIO_ENABLED ? (
            <SocialLinks dict={dict} />
          ) : (
            <Link
              href={localePath(locale, '/contact')}
              className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-fg"
            >
              {dict.footer.contact}
            </Link>
          )}
          <Link
            href={localePath(locale, '/privacy')}
            className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-fg"
          >
            {dict.footer.privacy}
          </Link>
        </nav>
      </Container>
    </footer>
  )
}
