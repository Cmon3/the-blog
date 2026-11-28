import './globals.css'
import { Inter } from 'next/font/google'
import { getDictionary } from '@/i18n/dictionaries'
import NotFoundContent from '@/components/NotFoundContent'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

/**
 * Localized 404 for the whole app. Why global-not-found and not
 * [locale]/not-found.tsx: our root layout lives under a dynamic [locale]
 * segment, and Next renders its 404 *without* route params, so the layout
 * cannot know the language (Next docs recommend global-not-found for this
 * case). It must be a full HTML document; the language is picked client-side
 * from the URL by NotFoundContent. Header/footer are omitted on purpose.
 */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={inter.variable}>
      <body className="flex min-h-dvh flex-col items-center justify-center font-sans">
        <NotFoundContent dicts={{ es: getDictionary('es').notFound, en: getDictionary('en').notFound }} />
      </body>
    </html>
  )
}
