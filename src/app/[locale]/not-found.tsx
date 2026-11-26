import Link from 'next/link'
import { defaultLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// not-found.tsx receives no params, so this renders in the default language.
// (The <html lang> from the layout is still correct for the current locale.)
export default function NotFound() {
  const dict = getDictionary(defaultLocale)
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-bold mb-4 bg-gradient-text bg-clip-text text-transparent">
        {dict.notFound.title}
      </h1>
      <p className="text-gray-600 mb-8">{dict.notFound.text}</p>
      <Link href="/" className="text-secondary-indigo hover:text-deep-purple font-semibold">
        {dict.notFound.back}
      </Link>
    </div>
  )
}
