export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-text bg-clip-text text-transparent">
          About The Wiggliest
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A place where thoughts take flight and ideas undergo beautiful transformations
        </p>
      </div>

      {/* Main Content */}
      <div className="prose prose-lg max-w-none">
        <div className="bg-gradient-wing rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Like the dragonfly's remarkable metamorphosis from water to air, ideas have the power to transform 
            and take flight in unexpected ways. The Wiggliest was born from the belief that every thought, 
            no matter how small, has the potential to create ripples of change in our world.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Dragonflies are symbols of transformation, adaptability, and deeper understanding. They remind us 
            that change is not only natural but necessary for growth. This blog embodies these principles, 
            offering a space where diverse perspectives converge and evolve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">What We Write About</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-primary-purple rounded-full"></span>
                <span>Technology and Digital Transformation</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-secondary-indigo rounded-full"></span>
                <span>Personal Growth and Mindfulness</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-accent-green rounded-full"></span>
                <span>Nature-Inspired Innovation</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-deep-purple rounded-full"></span>
                <span>Philosophy and Life Reflections</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-emerald rounded-full"></span>
                <span>Sustainable Living</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To inspire readers to embrace change, seek deeper understanding, and find beauty in 
              life's constant evolution. We believe in the power of thoughtful writing to spark 
              meaningful conversations and personal transformation.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Just as dragonflies hover gracefully between water and air, we aim to bridge different 
              worlds of thought, bringing together technology and nature, ancient wisdom and modern insights.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">The Dragonfly Spirit</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">✨</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Transformation</h3>
              <p className="text-gray-600">Embracing change as a catalyst for growth and new possibilities</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🧘</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mindfulness</h3>
              <p className="text-gray-600">Finding peace and clarity in the present moment</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🌱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Growth</h3>
              <p className="text-gray-600">Continuous learning and evolution in all aspects of life</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 bg-gradient-wing rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Join Our Community
        </h2>
        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
          Be part of a community that values thoughtful discourse, personal growth, and positive change.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/posts"
            className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            <span>Explore Articles</span>
            <span>→</span>
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center space-x-2 border border-secondary-indigo text-secondary-indigo px-6 py-3 rounded-lg font-semibold hover:bg-secondary-indigo hover:text-white transition-all duration-300"
          >
            <span>Get In Touch</span>
            <span>✉</span>
          </a>
        </div>
      </div>
    </div>
  )
}