/**
 * Header: logo, locale-aware nav with active highlighting, accessible mobile
 * menu and ES/EN language switcher. Client component (needs usePathname and
 * open/close state); it receives the dictionary as props from the server.
 */

'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { localePath, locales, stripLocale, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary['nav'] }) {
  const pathname = usePathname()
  // The menu is "open for" a specific pathname, so it closes automatically when
  // the path changes (no setState-in-effect needed).
  const [openFor, setOpenFor] = useState<string | null>(null)
  const open = openFor === pathname
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // The browser URL is /about (es) or /en/about, but during SSR of a rewritten
  // request it may be /es/about. Stripping any locale prefix makes both agree.
  const barePath = stripLocale(pathname)

  const navItems = [
    { href: '/', label: dict.home },
    { href: '/posts', label: dict.posts },
    { href: '/about', label: dict.about },
    { href: '/contact', label: dict.contact },
  ]

  const isActive = (href: string) =>
    href === '/' ? barePath === '/' : barePath === href || barePath.startsWith(`${href}/`)

  // Escape closes the menu and returns focus to the toggle button.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenFor(null)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = (href: string) =>
    `relative font-medium transition-colors duration-300 hover:text-secondary-indigo ${
      isActive(href) ? 'text-secondary-indigo' : 'text-gray-600'
    }`

  const switcher = (
    <div className="flex items-center space-x-2 text-sm" role="group" aria-label={dict.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={localePath(l, barePath)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? 'true' : undefined}
          className={`px-2 py-1 rounded font-semibold uppercase ${
            l === locale ? 'bg-secondary-indigo text-white' : 'text-gray-600 hover:text-secondary-indigo'
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  )

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href={localePath(locale, '/')} className="flex items-center space-x-3">
            <Image src="/dragonfly_blog_logo.svg" alt="The Wiggliest" width={65} height={65} className="drop-shadow-sm" />
            <span className="text-2xl font-bold bg-gradient-text bg-clip-text text-transparent">
              The Wiggliest
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <nav aria-label={dict.mainNav}>
              <ul className="flex space-x-8">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={linkClass(item.href)}
                    >
                      {item.label}
                      {isActive(item.href) && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"></span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {switcher}
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={buttonRef}
            type="button"
            className="md:hidden p-2 rounded text-gray-600 hover:text-secondary-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-indigo"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            onClick={() => setOpen(!open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile panel: contents only rendered when open; `hidden` keeps it out of the a11y tree */}
      <div id="mobile-menu" hidden={!open} className="md:hidden border-t border-gray-200 bg-white">
        {open && (
          <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
            <nav aria-label={dict.mainNav}>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={`block py-1 ${linkClass(item.href)}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {switcher}
          </div>
        )}
      </div>
    </header>
  )
}
