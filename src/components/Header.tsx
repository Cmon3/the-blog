/**
 * Header: brand (name + small dragonfly mark), locale-aware nav with active
 * state, accessible mobile menu and ES/EN switcher. Client component (needs
 * usePathname and open/close state); it receives the dictionary and feature
 * flags from the server so no personal strings enter the client bundle.
 */

'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { localePath, locales, stripLocale, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { site } from '@/content/site'

export default function Header({
  locale,
  dict,
  personalPortfolio = false,
}: {
  locale: Locale
  dict: Dictionary['nav']
  personalPortfolio?: boolean
}) {
  const pathname = usePathname()
  // The menu is "open for" a specific pathname, so it closes automatically when
  // the path changes (no setState-in-effect needed).
  const [openFor, setOpenFor] = useState<string | null>(null)
  const open = openFor === pathname
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // The browser URL is /projects (es) or /en/projects, but during SSR of a rewritten
  // request it may be /es/projects. Stripping any locale prefix makes both agree.
  const barePath = stripLocale(pathname)

  const navItems = personalPortfolio
    ? [
        { href: '/projects', label: dict.projects },
        { href: '/blog', label: dict.blog },
        { href: '/about', label: dict.about },
        { href: '/contact', label: dict.contact },
      ]
    : [
        { href: '/projects', label: dict.projects },
        { href: '/contact', label: dict.contact },
      ]

  const isActive = (href: string) => barePath === href || barePath.startsWith(`${href}/`)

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
    `inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-accent ${
      isActive(href) ? 'text-accent' : 'text-muted'
    }`

  const switcher = (
    <div className="flex items-center gap-1 text-xs" role="group" aria-label={dict.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={localePath(l, barePath)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? 'true' : undefined}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md font-semibold uppercase transition-colors ${
            l === locale ? 'bg-accent-soft text-accent' : 'text-muted hover:text-accent'
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link
            href={localePath(locale, '/')}
            aria-label={dict.homeLabel}
            className="flex min-h-11 items-center gap-2.5"
          >
            {/* Decorative mark: the brand name next to it already says who this is. */}
            <Image src="/dragonfly_blog_logo.svg" alt="" width={32} height={20} aria-hidden="true" />
            <span className="text-base font-semibold tracking-tight">{site.brand}</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 md:flex">
            <nav aria-label={dict.mainNav}>
              <ul className="flex gap-6">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={linkClass(item.href)}
                    >
                      {item.label}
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
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-muted hover:text-accent md:hidden"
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
      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg md:hidden">
        {open && (
          <div className="mx-auto max-w-5xl space-y-2 px-4 py-3 sm:px-6">
            <nav aria-label={dict.mainNav}>
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={`flex ${linkClass(item.href)}`}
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
