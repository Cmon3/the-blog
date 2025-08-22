/**
 * Root Layout Component
 * 
 * This is the main layout that wraps all pages in the application.
 * It defines the basic HTML structure and includes global components
 * that appear on every page (Header and Footer).
 * 
 * Next.js automatically wraps all pages with this layout.
 */

import type { Metadata } from 'next'
import { Inter } from 'next/font/google' // Google Font integration
import './globals.css' // Global styles (Tailwind CSS)
import Header from '@/components/Header' // Site header with navigation
import Footer from '@/components/Footer' // Site footer

// Configure the Inter font for the entire application
const inter = Inter({ subsets: ['latin'] })

// SEO metadata that appears in browser tabs and search results
export const metadata: Metadata = {
  title: 'The Wiggliest', // Default page title
  description: 'Where thoughts take flight and ideas transform', // Meta description
}

/**
 * Root Layout Function
 * 
 * @param children - The page content that will be rendered inside the layout
 * @returns The complete HTML structure for every page
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en"> {/* Set language for accessibility and SEO */}
      <body className={inter.className}> {/* Apply Inter font to entire site */}
        
        {/* Header appears on every page */}
        <Header />
        
        {/* Main content area - this is where individual pages render */}
        <main className="min-h-screen bg-white">
          {children} {/* Page-specific content goes here */}
        </main>
        
        {/* Footer appears on every page */}
        <Footer />
        
      </body>
    </html>
  )
}