import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// Dot colors for the topic list; index-matched with dict.topics.
const dotColors = ['bg-primary-purple', 'bg-secondary-indigo', 'bg-accent-green', 'bg-deep-purple', 'bg-emerald']
const valueIcons = ['✨', '🧘', '🌱']

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale).about

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
          {dict.title}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">{dict.subtitle}</p>
      </div>

      {/* Main Content */}
      <div className="prose prose-lg max-w-none">
        <div className="bg-gradient-wing rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">{dict.storyTitle}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{dict.story1}</p>
          <p className="text-gray-700 leading-relaxed">{dict.story2}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{dict.topicsTitle}</h2>
            <ul className="space-y-3 text-gray-700">
              {dict.topics.map((topic, i) => (
                <li key={topic} className="flex items-center space-x-3">
                  <span className={`w-2 h-2 ${dotColors[i % dotColors.length]} rounded-full`}></span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{dict.missionTitle}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">{dict.mission1}</p>
            <p className="text-gray-700 leading-relaxed">{dict.mission2}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">{dict.spiritTitle}</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {dict.values.map((v, i) => (
              <div key={v.title}>
                <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">{valueIcons[i]}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 bg-gradient-wing rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">{dict.joinTitle}</h2>
        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">{dict.joinText}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={localePath(locale, '/posts')}
            className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            <span>{dict.exploreArticles}</span>
            <span>→</span>
          </Link>
          <Link
            href={localePath(locale, '/contact')}
            className="inline-flex items-center justify-center space-x-2 border border-secondary-indigo text-secondary-indigo px-6 py-3 rounded-lg font-semibold hover:bg-secondary-indigo hover:text-white transition-all duration-300"
          >
            <span>{dict.getInTouch}</span>
            <span>✉</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
