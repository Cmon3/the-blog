import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, localePath, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// Sample blog posts data
const posts = {
  'digital-transformation': {
    title: 'The Art of Digital Transformation',
    content: `
      <p>In today's rapidly evolving technological landscape, digital transformation has become more than just a buzzword—it's a fundamental shift that touches every aspect of our lives. Much like the dragonfly's remarkable metamorphosis from a water-dwelling nymph to an aerial marvel, our digital evolution represents one of the most profound changes in human history.</p>

      <h2>The Metamorphosis Begins</h2>
      <p>Digital transformation isn't merely about adopting new technologies; it's about reimagining how we work, communicate, and solve problems. Just as a dragonfly must completely restructure its body and adapt to a new environment, organizations and individuals must be willing to fundamentally change their approach to succeed in the digital age.</p>

      <p>Consider how the dragonfly's transformation is both gradual and sudden. For years, it lives underwater, slowly developing. Then, in a matter of hours, it emerges completely transformed—equipped with new capabilities that allow it to thrive in an entirely different realm. Similarly, digital transformation often appears to happen overnight, but it's built on years of groundwork and preparation.</p>

      <h2>Lessons from Nature</h2>
      <p>The dragonfly's compound eyes, capable of detecting the slightest movements and seeing in nearly 360 degrees, offer a perfect metaphor for the digital awareness we need to develop. In our interconnected world, we must cultivate the ability to perceive opportunities and threats from multiple directions simultaneously.</p>

      <p>Just as dragonflies can hover, move backward, and change direction instantly, digital transformation requires agility and adaptability. Organizations that can pivot quickly, embrace new technologies, and adapt their strategies in real-time are the ones that will thrive in our digital ecosystem.</p>

      <h2>The Water-to-Air Transition</h2>
      <p>The transition from water to air represents more than just a change of environment—it's a complete shift in perspective and capability. In the digital realm, this might represent the move from traditional business models to digital-first approaches, from hierarchical structures to networked organizations, or from linear thinking to systems thinking.</p>

      <p>This transformation requires courage. The dragonfly must leave the safety of its aquatic environment and trust in abilities it has never used. Similarly, digital transformation often requires us to abandon familiar processes and embrace uncertainty.</p>

      <h2>Embracing the Digital Dragonfly Mindset</h2>
      <p>To successfully navigate digital transformation, we must adopt what I call the "digital dragonfly mindset":</p>
      
      <ul>
        <li><strong>Adaptability:</strong> Be ready to change direction when circumstances shift</li>
        <li><strong>Multidirectional Awareness:</strong> Keep an eye on emerging trends from all sectors and industries</li>
        <li><strong>Graceful Transition:</strong> Move between different modes of operation with ease</li>
        <li><strong>Patience in Development:</strong> Understand that true transformation takes time to develop properly</li>
        <li><strong>Trust in New Abilities:</strong> Have confidence in capabilities you haven't fully tested yet</li>
      </ul>

      <h2>The Future Takes Flight</h2>
      <p>As we continue to evolve in our digital transformation journey, we must remember that like the dragonfly, we're not just changing tools or processes—we're developing entirely new capabilities. The question isn't whether transformation will continue, but whether we'll embrace it with the grace and adaptability that nature has perfected over millions of years.</p>

      <p>The dragonfly's journey from water to air reminds us that transformation, while challenging, opens up possibilities we never imagined. In our digital age, those who successfully complete this metamorphosis will find themselves equipped to soar in ways they never thought possible.</p>
    `,
    date: 'August 21, 2025',
    category: 'Technology',
    readTime: '5 min read',
    author: 'Dragonfly Editorial Team'
  },
  'beauty-in-change': {
    title: 'Finding Beauty in Change',
    content: `
      <p>Change is the only constant in life, yet it remains one of the most challenging aspects of human existence to embrace. Like the dragonfly that transforms from an aquatic creature to a master of the air, we too must learn to find beauty in the inevitable shifts that shape our lives.</p>

      <h2>The Resistance to Change</h2>
      <p>Our natural inclination is to resist change, to cling to the familiar and predictable. This resistance is deeply rooted in our survival instincts—what's known feels safe, while the unknown carries potential danger. Yet this very resistance often prevents us from discovering the extraordinary beauty that lies within transformation.</p>

      <p>Consider the dragonfly nymph, living comfortably in its aquatic world. If it could choose, would it willingly give up everything it knows to become something completely different? Yet without this transformation, it would never experience the freedom of flight, the vastness of the sky, or the perspective that comes with soaring above the water's surface.</p>

      <h2>Patterns of Natural Beauty</h2>
      <p>Nature provides us with countless examples of how change creates beauty. The seasons transform the landscape in cycles of renewal and rest. A caterpillar dissolves completely in its chrysalis, emerging as a butterfly with wings painted in colors that seem too vibrant to be real. Rivers carve magnificent canyons through patient persistence over millennia.</p>

      <p>These natural patterns teach us that beauty often emerges not despite change, but because of it. The Japanese concept of "mono no aware"—the awareness of the impermanence of all things—suggests that it's precisely because things change and pass away that they possess such profound beauty.</p>

      <h2>The Alchemy of Personal Transformation</h2>
      <p>In our personal lives, we undergo countless transformations—some by choice, others thrust upon us by circumstances. Each relationship changes us. Every challenge we overcome adds new facets to our character. Even our failures sculpt us into more resilient, empathetic beings.</p>

      <p>Like the dragonfly's iridescent wings that shimmer with different colors depending on the angle of light, we too reveal new aspects of ourselves as we move through different phases of life. The shy child might become a confident leader. The rigid planner might learn to embrace spontaneity. The skeptic might discover faith.</p>

      <h2>Finding Grace in Transition</h2>
      <p>The key to finding beauty in change lies not in eliminating the discomfort of transition, but in learning to move through it with grace. The dragonfly doesn't fight its metamorphosis—it surrenders to the process, trusting in an outcome it cannot yet comprehend.</p>

      <p>This surrender doesn't mean passive acceptance. Rather, it's an active choice to work with change rather than against it. It's the decision to see change as a creative force, constantly sculpting us into more complete versions of ourselves.</p>

      <h2>The Compound Vision of Growth</h2>
      <p>Dragonflies possess compound eyes that allow them to see in multiple directions simultaneously, processing thousands of images into a coherent picture. Similarly, when we learn to view change through this multifaceted lens, we begin to see patterns and connections we previously missed.</p>

      <p>That career setback might be redirecting us toward a more fulfilling path. The end of a relationship might be opening space for deeper self-discovery. The challenge that tests our limits might be developing strength we didn't know we possessed.</p>

      <h2>Embracing the Dance</h2>
      <p>Change is not something that happens to us—it's something we participate in, like a dance with an ever-shifting partner. The beauty emerges when we learn the steps, when we stop stepping on our partner's toes and start moving in harmony with the rhythm of transformation.</p>

      <p>The dragonfly's flight appears effortless, but it's actually the result of precise coordination between four wings moving independently. Each wing contributes to the whole, creating a graceful dance through the air. Our lives, too, become beautiful when we learn to coordinate all aspects of ourselves with the changes around us.</p>

      <h2>The Iridescence of Resilience</h2>
      <p>Perhaps the most beautiful aspect of change is how it develops our resilience—not as a hard shell that protects us from further change, but as an iridescent quality that allows us to reflect and transform whatever light shines upon us.</p>

      <p>Like the dragonfly's wings that shift from transparent to brilliant blue to emerald green depending on the perspective, our capacity to handle change becomes a source of dynamic beauty. We learn to be fluid yet strong, delicate yet durable, grounded yet capable of soaring.</p>

      <p>In embracing change, we don't just survive transformation—we become transformation. We become living examples of how beauty emerges not from staying the same, but from the courage to become something new while honoring what we've been.</p>
    `,
    date: 'August 18, 2025',
    category: 'Philosophy',
    readTime: '4 min read',
    author: 'Dragonfly Editorial Team'
  },
  'mindful-living': {
    title: 'The Zen of Mindful Living',
    content: `
      <p>In our hyperconnected, fast-paced world, the art of mindful living has become more crucial than ever. Like the dragonfly that hovers gracefully above the water's surface—perfectly still yet fully alert—we too can learn to find peace and clarity in the present moment.</p>

      <h2>The Stillness Within Motion</h2>
      <p>One of the most remarkable abilities of the dragonfly is its capacity to remain perfectly motionless while hovering, all four wings beating independently at up to 30 beats per second. This creates a beautiful paradox: intense activity that produces profound stillness. This is the essence of mindful living—finding calm at the center of life's constant motion.</p>

      <p>Mindfulness doesn't require us to retreat from the world or slow down our external activities. Instead, it invites us to discover the still point within ourselves, the place of awareness that remains unchanged regardless of what's happening around us.</p>

      <h2>The Art of Presence</h2>
      <p>Dragonflies are masters of presence. When hunting, they don't think about yesterday's missed meal or tomorrow's potential prey. They are completely absorbed in the current moment, their compound eyes processing thousands of visual inputs to create a complete picture of their immediate environment.</p>

      <p>This total presence is what gives them their extraordinary hunting accuracy—some species have success rates of up to 95%. When we learn to be fully present in our own lives, we too discover an enhanced ability to navigate challenges and seize opportunities.</p>

      <h2>The Reflection Practice</h2>
      <p>Dragonflies are often found near water, and there's wisdom in this preference. Water provides reflection—both literal and metaphorical. The surface of a pond mirrors the sky above while revealing the depths below, just as mindful reflection allows us to see both our aspirations and our deeper truths.</p>

      <p>In mindful living, regular reflection becomes essential. Not the anxious rumination that keeps us trapped in loops of worry, but gentle, curious observation of our thoughts, feelings, and experiences. Like the dragonfly skimming the water's surface, we learn to touch our experiences lightly without becoming submerged in them.</p>

      <h2>The Lightness of Being</h2>
      <p>Despite their precision and strength, dragonflies embody a quality of lightness. They can change direction instantly, hover effortlessly, and move with a grace that seems to defy the laws of physics. This lightness comes not from being detached from life, but from being perfectly adapted to it.</p>

      <p>Mindful living cultivates this same lightness of being. We learn to hold our goals, relationships, and identities with appropriate firmness—engaged but not grasping, committed but not rigid. This allows us to respond rather than react, to flow with life's changes rather than being broken by them.</p>

      <h2>The Wide-Angle Vision</h2>
      <p>The dragonfly's compound eyes provide nearly 360-degree vision, allowing it to see opportunities and threats from all directions while maintaining focus on its chosen target. This is a perfect metaphor for mindful awareness—maintaining broad, open attention while staying centered on what truly matters.</p>

      <p>In practice, this means developing the ability to be aware of our thoughts and emotions without being controlled by them, to notice external pressures without automatically succumbing to them, and to stay connected to our values while remaining flexible in our methods.</p>

      <h2>The Rhythm of Natural Cycles</h2>
      <p>Dragonflies understand the importance of timing. They emerge when conditions are right, hunt when prey is abundant, and rest when energy conservation is needed. Their lives are perfectly synchronized with natural rhythms and cycles.</p>

      <p>Mindful living involves reconnecting with our own natural rhythms—honoring our need for both activity and rest, engagement and solitude, growth and consolidation. It means recognizing that there are seasons in our lives, just as there are in nature, and that each season has its own gifts and requirements.</p>

      <h2>The Practice of Gentle Attention</h2>
      <p>The dragonfly's touch on water is so light it barely creates ripples. This gentle contact allows it to sense the water's temperature and chemistry without disturbing the ecosystem below. Similarly, mindful attention is characterized by a light, non-intrusive awareness that observes without judgment and experiences without demanding change.</p>

      <p>This doesn't mean being passive or accepting everything without discernment. Rather, it means approaching our experience with curiosity and kindness, allowing things to be as they are while maintaining the wisdom to act appropriately when action is needed.</p>

      <h2>Integration and Transformation</h2>
      <p>The dragonfly seamlessly integrates its aquatic past with its aerial present. It doesn't reject its underwater origins but instead uses that foundation to support its new form of existence. In mindful living, we learn to integrate all aspects of our experience—the pleasant and unpleasant, the successful and challenging—into a coherent whole.</p>

      <p>This integration is transformative. Like the dragonfly that emerges from water with the ability to master air, mindful practice doesn't just help us cope with life—it reveals capacities we didn't know we possessed. We discover that we can be both strong and gentle, focused and flexible, active and at peace.</p>

      <h2>The Invitation to Hover</h2>
      <p>Perhaps the most profound teaching of the dragonfly is the invitation to hover—to find that perfect balance point where we can be fully present to what is, without needing to go anywhere or become anything different. In this hovering space, we discover that the present moment contains everything we need for peace, clarity, and authentic action.</p>

      <p>This is the zen of mindful living: learning to hover gracefully in the midst of life's constant flow, finding stillness within movement, and discovering that the present moment, fully embraced, is indeed the gateway to a more awakened way of being.</p>
    `,
    date: 'August 15, 2025',
    category: 'Wellness',
    readTime: '6 min read',
    author: 'Dragonfly Editorial Team'
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  // `params` is a Promise in Next 15+/16.
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale).posts
  const post = posts[slug as keyof typeof posts]

  if (!post) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Navigation */}
      <nav className="mb-8">
        <Link 
          href={localePath(locale, '/posts')} 
          className="inline-flex items-center space-x-2 text-secondary-indigo hover:text-deep-purple transition-colors"
        >
          <span>←</span>
          <span>{dict.backToPosts}</span>
        </Link>
      </nav>

      {/* Article Header */}
      <header className="mb-12">
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <span className="inline-block bg-gradient-primary text-white text-sm px-4 py-1 rounded-full font-medium">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">{post.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight bg-gradient-text bg-clip-text text-transparent">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between text-gray-600 border-b border-gray-200 pb-6">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">D</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{post.author}</p>
                <time className="text-sm">{post.date}</time>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 text-gray-400 hover:text-secondary-indigo transition-colors">
                <span className="text-lg">🔗</span>
              </button>
              <button className="p-2 text-gray-400 hover:text-secondary-indigo transition-colors">
                <span className="text-lg">📤</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="prose prose-lg prose-gray max-w-none">
        <div 
          className="article-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {/* Article Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-200">
        <div className="bg-gradient-wing rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            {dict.continueTitle}
          </h3>
          <p className="text-gray-700 mb-6">
            {dict.continueText}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={localePath(locale, '/posts')}
              className="inline-flex items-center justify-center space-x-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              <span>{dict.exploreMore}</span>
              <span>→</span>
            </Link>
            <Link
              href={localePath(locale, '/contact')}
              className="inline-flex items-center justify-center space-x-2 border border-secondary-indigo text-secondary-indigo px-6 py-3 rounded-lg font-semibold hover:bg-secondary-indigo hover:text-white transition-all duration-300"
            >
              <span>{dict.shareThoughts}</span>
              <span>💭</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Generate static params for all known posts
export function generateStaticParams() {
  // One page per (locale, slug) pair. Post bodies are English-only for now.
  return locales.flatMap((locale) => Object.keys(posts).map((slug) => ({ locale, slug })))
}