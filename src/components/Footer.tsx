/**
 * Footer: copyright and utility links. Links go through localePath so they
 * stay in the current language once real pages exist.
 */

import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary['footer'] }) {
  // Placeholder destinations: replace with real pages / feed when they exist.
  const links = [
    { href: '/privacy', label: dict.privacy },
    { href: '/terms', label: dict.terms },
    { href: '/rss.xml', label: dict.rss },
  ]

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} The Wiggliest. {dict.rights}
          </p>
          <div className="flex space-x-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={localePath(locale, l.href)}
                className="text-sm text-gray-600 hover:text-secondary-indigo transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
