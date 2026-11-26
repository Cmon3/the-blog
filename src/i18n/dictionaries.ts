import type { Locale } from './config'

// Spanish is the source of truth. `en` is typed as `typeof es`, so a missing
// or extra key in English is a compile error and breaks the build.
// NOTE: placeholder copy carried over from the original blog; to be replaced.
const es = {
  meta: {
    title: 'The Wiggliest',
    description: 'Donde los pensamientos echan a volar y las ideas se transforman',
  },
  nav: {
    home: 'Inicio',
    posts: 'Artículos',
    about: 'Sobre mí',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    language: 'Idioma',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    privacy: 'Privacidad',
    terms: 'Términos',
    rss: 'RSS',
  },
  home: {
    heroTitle: 'Bienvenido a The Wiggliest',
    heroSubtitle: 'Donde los pensamientos echan a volar y las ideas se transforman',
    latestPosts: 'Últimos artículos',
    readMore: 'Leer más',
    ctaTitle: 'Explora más historias',
    ctaText: 'Sumérgete en nuestra colección de artículos e ideas',
    viewAll: 'Ver todos los artículos',
  },
  posts: {
    title: 'Todos los artículos',
    subtitle: 'Explora nuestra colección de artículos sobre tecnología, naturaleza y crecimiento personal',
    categories: ['Todos', 'Tecnología', 'Filosofía', 'Bienestar', 'Ciencia', 'Crecimiento personal', 'Medio ambiente'],
    readMore: 'Leer más',
    loadMore: 'Cargar más artículos',
    backToPosts: 'Volver a los artículos',
    continueTitle: 'Continúa el viaje',
    continueText: '¡Gracias por leer! Nos encantaría saber tu opinión y seguir la conversación.',
    exploreMore: 'Explorar más artículos',
    shareThoughts: 'Comparte tu opinión',
  },
  about: {
    title: 'Sobre The Wiggliest',
    subtitle: 'Un lugar donde los pensamientos echan a volar y las ideas viven hermosas transformaciones',
    storyTitle: 'Nuestra historia',
    story1:
      'Igual que la notable metamorfosis de la libélula del agua al aire, las ideas tienen el poder de transformarse y echar a volar de formas inesperadas. The Wiggliest nació de la creencia de que cada pensamiento, por pequeño que sea, puede crear ondas de cambio en el mundo.',
    story2:
      'Las libélulas son símbolos de transformación, adaptabilidad y comprensión profunda. Nos recuerdan que el cambio no solo es natural sino necesario para crecer. Este blog encarna esos principios y ofrece un espacio donde convergen y evolucionan perspectivas diversas.',
    topicsTitle: 'Sobre qué escribimos',
    topics: [
      'Tecnología y transformación digital',
      'Crecimiento personal y mindfulness',
      'Innovación inspirada en la naturaleza',
      'Filosofía y reflexiones de vida',
      'Vida sostenible',
    ],
    missionTitle: 'Nuestra misión',
    mission1:
      'Inspirar a los lectores a abrazar el cambio, buscar una comprensión más profunda y encontrar belleza en la constante evolución de la vida. Creemos en el poder de la escritura reflexiva para generar conversaciones y transformación personal.',
    mission2:
      'Igual que las libélulas se mecen entre el agua y el aire, aspiramos a tender puentes entre mundos de pensamiento, uniendo tecnología y naturaleza, sabiduría antigua y visión moderna.',
    spiritTitle: 'El espíritu de la libélula',
    values: [
      { title: 'Transformación', text: 'Abrazar el cambio como catalizador de crecimiento y nuevas posibilidades' },
      { title: 'Atención plena', text: 'Encontrar paz y claridad en el momento presente' },
      { title: 'Crecimiento', text: 'Aprendizaje continuo y evolución en todos los aspectos de la vida' },
    ],
    joinTitle: 'Únete a nuestra comunidad',
    joinText: 'Forma parte de una comunidad que valora el diálogo reflexivo, el crecimiento personal y el cambio positivo.',
    exploreArticles: 'Explorar artículos',
    getInTouch: 'Ponte en contacto',
  },
  contact: {
    title: 'Ponte en contacto',
    subtitle: 'Nos encantaría saber de ti. Envíanos un mensaje y responderemos lo antes posible.',
    connectTitle: 'Conecta con nosotros',
    email: 'Correo',
    social: 'Redes sociales',
    socialText: 'Sigue nuestro viaje',
    location: 'Ubicación',
    locationText: 'Remoto • Comunidad global',
    whyTitle: '¿Por qué escribirnos?',
    reasons: [
      'Comparte tu historia o tus ideas',
      'Colabora en contenidos',
      'Haz preguntas o danos tu opinión',
      'Sugiere temas para futuros artículos',
    ],
    formTitle: 'Envíanos un mensaje',
    name: 'Tu nombre *',
    namePlaceholder: 'Escribe tu nombre completo',
    emailLabel: 'Correo electrónico *',
    emailPlaceholder: 'Escribe tu correo',
    subject: 'Asunto *',
    subjectPlaceholder: '¿De qué se trata?',
    message: 'Mensaje *',
    messagePlaceholder: 'Comparte tus pensamientos, preguntas o ideas...',
    send: 'Enviar mensaje',
    clear: 'Borrar formulario',
    required: '* Campos obligatorios. Respetamos tu privacidad y nunca compartiremos tu información.',
    thanks: '¡Gracias por tu mensaje! Te responderemos pronto.',
    joinTitle: 'Únete a nuestra comunidad',
    joinText:
      'Mantente al día con nuestros últimos artículos y forma parte de conversaciones que inspiran crecimiento y transformación.',
    browse: 'Ver artículos',
    newsletter: 'Suscribirse al boletín',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o se ha movido.',
    back: 'Volver al inicio',
  },
}

const en: typeof es = {
  meta: {
    title: 'The Wiggliest',
    description: 'Where thoughts take flight and ideas transform',
  },
  nav: {
    home: 'Home',
    posts: 'Posts',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    language: 'Language',
  },
  footer: {
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    rss: 'RSS',
  },
  home: {
    heroTitle: 'Welcome to The Wiggliest',
    heroSubtitle: 'Where thoughts take flight and ideas transform',
    latestPosts: 'Latest Posts',
    readMore: 'Read More',
    ctaTitle: 'Explore More Stories',
    ctaText: 'Dive deeper into our collection of thoughtful articles and insights',
    viewAll: 'View All Posts',
  },
  posts: {
    title: 'All Posts',
    subtitle: 'Explore our collection of thoughtful articles on technology, nature, and personal growth',
    categories: ['All', 'Technology', 'Philosophy', 'Wellness', 'Science', 'Personal Growth', 'Environment'],
    readMore: 'Read More',
    loadMore: 'Load More Posts',
    backToPosts: 'Back to Posts',
    continueTitle: 'Continue the Journey',
    continueText: "Thank you for reading! We'd love to hear your thoughts and continue the conversation.",
    exploreMore: 'Explore More Posts',
    shareThoughts: 'Share Your Thoughts',
  },
  about: {
    title: 'About The Wiggliest',
    subtitle: 'A place where thoughts take flight and ideas undergo beautiful transformations',
    storyTitle: 'Our Story',
    story1:
      "Like the dragonfly's remarkable metamorphosis from water to air, ideas have the power to transform and take flight in unexpected ways. The Wiggliest was born from the belief that every thought, no matter how small, has the potential to create ripples of change in our world.",
    story2:
      'Dragonflies are symbols of transformation, adaptability, and deeper understanding. They remind us that change is not only natural but necessary for growth. This blog embodies these principles, offering a space where diverse perspectives converge and evolve.',
    topicsTitle: 'What We Write About',
    topics: [
      'Technology and Digital Transformation',
      'Personal Growth and Mindfulness',
      'Nature-Inspired Innovation',
      'Philosophy and Life Reflections',
      'Sustainable Living',
    ],
    missionTitle: 'Our Mission',
    mission1:
      "To inspire readers to embrace change, seek deeper understanding, and find beauty in life's constant evolution. We believe in the power of thoughtful writing to spark meaningful conversations and personal transformation.",
    mission2:
      'Just as dragonflies hover gracefully between water and air, we aim to bridge different worlds of thought, bringing together technology and nature, ancient wisdom and modern insights.',
    spiritTitle: 'The Dragonfly Spirit',
    values: [
      { title: 'Transformation', text: 'Embracing change as a catalyst for growth and new possibilities' },
      { title: 'Mindfulness', text: 'Finding peace and clarity in the present moment' },
      { title: 'Growth', text: 'Continuous learning and evolution in all aspects of life' },
    ],
    joinTitle: 'Join Our Community',
    joinText: 'Be part of a community that values thoughtful discourse, personal growth, and positive change.',
    exploreArticles: 'Explore Articles',
    getInTouch: 'Get In Touch',
  },
  contact: {
    title: 'Get In Touch',
    subtitle: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    connectTitle: 'Connect With Us',
    email: 'Email',
    social: 'Social Media',
    socialText: 'Follow our journey',
    location: 'Location',
    locationText: 'Remote • Global Community',
    whyTitle: 'Why Reach Out?',
    reasons: [
      'Share your story or insights',
      'Collaborate on content',
      'Ask questions or provide feedback',
      'Suggest topics for future posts',
    ],
    formTitle: 'Send us a Message',
    name: 'Your Name *',
    namePlaceholder: 'Enter your full name',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'Enter your email',
    subject: 'Subject *',
    subjectPlaceholder: "What's this about?",
    message: 'Message *',
    messagePlaceholder: 'Share your thoughts, questions, or ideas...',
    send: 'Send Message',
    clear: 'Clear Form',
    required: '* Required fields. We respect your privacy and will never share your information.',
    thanks: "Thank you for your message! We'll get back to you soon.",
    joinTitle: 'Join Our Community',
    joinText:
      'Stay updated with our latest posts and be part of meaningful conversations that inspire growth and transformation.',
    browse: 'Browse Articles',
    newsletter: 'Subscribe to Newsletter',
  },
  notFound: {
    title: 'Page not found',
    text: "The page you're looking for doesn't exist or has moved.",
    back: 'Back to home',
  },
}

export type Dictionary = typeof es

const dictionaries: Record<Locale, Dictionary> = { es, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
