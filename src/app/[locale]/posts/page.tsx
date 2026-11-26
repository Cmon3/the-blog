import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

const allPosts = [
  {
    id: 1,
    title: 'The Art of Digital Transformation',
    excerpt: 'Exploring how technology evolves and transforms our daily experiences, much like a dragonfly\'s metamorphosis from water to air.',
    date: 'August 21, 2025',
    slug: 'digital-transformation',
    category: 'Technology',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Finding Beauty in Change',
    excerpt: 'Life\'s constant evolution mirrors nature\'s patterns. Discover how embracing change can lead to unexpected beauty and growth.',
    date: 'August 18, 2025',
    slug: 'beauty-in-change',
    category: 'Philosophy',
    readTime: '4 min read'
  },
  {
    id: 3,
    title: 'The Zen of Mindful Living',
    excerpt: 'Learning to pause and appreciate the present moment, inspired by the graceful stillness of dragonflies hovering over water.',
    date: 'August 15, 2025',
    slug: 'mindful-living',
    category: 'Wellness',
    readTime: '6 min read'
  },
  {
    id: 4,
    title: 'Innovation Through Biomimicry',
    excerpt: 'How nature\'s designs inspire revolutionary technological breakthroughs, from dragonfly wings to aircraft engineering.',
    date: 'August 12, 2025',
    slug: 'biomimicry-innovation',
    category: 'Science',
    readTime: '7 min read'
  },
  {
    id: 5,
    title: 'The Power of Perspective',
    excerpt: 'Changing your viewpoint can transform challenges into opportunities, much like how dragonflies see the world through compound eyes.',
    date: 'August 09, 2025',
    slug: 'power-of-perspective',
    category: 'Personal Growth',
    readTime: '5 min read'
  },
  {
    id: 6,
    title: 'Sustainable Living Practices',
    excerpt: 'Simple changes that make a big impact on our environment, inspired by the delicate balance of aquatic ecosystems.',
    date: 'August 06, 2025',
    slug: 'sustainable-living',
    category: 'Environment',
    readTime: '8 min read'
  }
]


export default async function Posts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale).posts

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-text bg-clip-text text-transparent">
          {dict.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {dict.subtitle}
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {dict.categories.map((category) => (
          <button
            key={category}
            className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 hover:border-secondary-indigo hover:text-secondary-indigo transition-colors duration-300 bg-white hover:bg-gray-50"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {allPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 group relative"
          >
            {/* Category Badge */}
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-gradient-primary text-white text-xs px-3 py-1 rounded-full font-medium">
                {post.category}
              </span>
              <span className="text-sm text-gray-500">{post.readTime}</span>
            </div>

            {/* Post Content */}
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-secondary-indigo transition-colors">
                <Link href={localePath(locale, `/posts/${post.slug}`)} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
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

      {/* Load More Button */}
      <div className="text-center mt-12">
        <button className="bg-gradient-wing text-deep-purple px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 border border-deep-purple/20 hover:border-deep-purple/40">
          {dict.loadMore}
        </button>
      </div>
    </div>
  )
}