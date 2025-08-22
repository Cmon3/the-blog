/**
 * Header Component
 * 
 * Displays the main navigation header for the blog with:
 * - Logo and site title
 * - Navigation menu with active state highlighting
 * - Responsive design
 * - Sticky positioning for better UX
 */

'use client' // Required for client-side hooks like usePathname

import Link from 'next/link'
import { usePathname } from 'next/navigation' // Hook to get current page path
import Image from 'next/image' // Optimized image component from Next.js

export default function Header() {
  // Get current pathname to highlight active navigation item
  const pathname = usePathname()

  // Navigation menu items - easy to modify or add new pages
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/posts', label: 'Posts' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    // Sticky header that stays at top when scrolling
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      {/* Container with max width and center alignment */}
      <div className="max-w-6xl mx-auto px-4">
        {/* Flexbox layout: logo on left, nav on right */}
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and site title - clickable link to home */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/dragonfly_blog_logo.svg" // Logo from public folder
              alt="The Wiggliest"
              width={65}
              height={65}
              className="drop-shadow-sm" // Subtle shadow for depth
            />
            {/* Site title with gradient text effect */}
            <h1 className="text-2xl font-bold bg-gradient-text bg-clip-text text-transparent">
              The Wiggliest
            </h1>
          </Link>

          {/* Main navigation menu */}
          <nav>
            <ul className="flex space-x-8">
              {/* Loop through navigation items */}
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative text-gray-600 hover:text-secondary-indigo font-medium transition-colors duration-300 ${
                      // Highlight current page with different color
                      pathname === item.href ? 'text-secondary-indigo' : ''
                    }`}
                  >
                    {item.label}
                    {/* Active page indicator - colored bar under current page */}
                    {pathname === item.href && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"></span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}