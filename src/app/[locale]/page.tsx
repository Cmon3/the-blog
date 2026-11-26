/**
 * Home Page Component
 * 
 * The main landing page of The Wiggliest.
 * Features:
 * - Hero section with animated background
 * - Featured blog posts grid
 * - Call-to-action section
 */

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// Featured posts data - consider moving to a separate data file or CMS
const featuredPosts = [
  {
    id: 1,
    title: 'The Art of Digital Transformation',
    excerpt: 'Exploring how technology evolves and transforms our daily experiences, much like a dragonfly\'s metamorphosis from water to air.',
    date: 'August 21, 2025',
    slug: 'digital-transformation' // URL slug for the individual post page
  },
  {
    id: 2,
    title: 'Finding Beauty in Change',
    excerpt: 'Life\'s constant evolution mirrors nature\'s patterns. Discover how embracing change can lead to unexpected beauty and growth.',
    date: 'August 18, 2025',
    slug: 'beauty-in-change'
  },
  {
    id: 3,
    title: 'The Zen of Mindful Living',
    excerpt: 'Learning to pause and appreciate the present moment, inspired by the graceful stillness of dragonflies hovering over water.',
    date: 'August 15, 2025',
    slug: 'mindful-living'
  }
]

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale).home

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-wing rounded-2xl mb-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
            {dict.heroTitle}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {dict.heroSubtitle}
          </p>
        </div>
        
        {/* Floating animation background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-2 h-2 bg-light-purple/20 rounded-full animate-pulse" 
               style={{top: '20%', left: '10%', animationDelay: '0s'}}></div>
          <div className="absolute w-1 h-1 bg-secondary-indigo/30 rounded-full animate-pulse" 
               style={{top: '60%', left: '80%', animationDelay: '2s'}}></div>
          <div className="absolute w-3 h-3 bg-accent-green/20 rounded-full animate-pulse" 
               style={{top: '40%', left: '70%', animationDelay: '1s'}}></div>
        </div>
      </section>

      {/* Featured Posts */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          {dict.latestPosts}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 group">
              <div className="mb-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-secondary-indigo transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </div>
                <time className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full border">
                  {post.date}
                </time>
              </div>
              
              <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              
              <Link
                href={localePath(locale, `/posts/${post.slug}`)}
                className="inline-flex items-center space-x-2 text-secondary-indigo hover:text-deep-purple font-semibold transition-colors group"
              >
                <span>{dict.readMore}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              
              {/* Gradient border on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 mt-16">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          {dict.ctaTitle}
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          {dict.ctaText}
        </p>
        <Link
          href={localePath(locale, '/posts')}
          className="inline-flex items-center space-x-2 bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          <span>{dict.viewAll}</span>
          <span>→</span>
        </Link>
      </section>
    </div>
  )
}