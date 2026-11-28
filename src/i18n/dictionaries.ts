import type { Locale } from './config'

// Spanish is the source of truth. `en` is typed as `typeof es`, so a missing
// or extra key in English is a compile error and breaks the build.
// Only UI strings live here; studio/project texts live in src/content/.
const es = {
  meta: {
    homeDescription:
      'cmonworks es un estudio independiente de productos digitales y MVPs desde Barcelona. Descubre Visibia, Escaque, Watchprint y Quipu.',
    projectsTitle: 'Productos',
    projectsDescription:
      'Productos digitales y MVPs de cmonworks: qué resuelve cada uno y enlaces para probarlos.',
    blogTitle: 'Blog',
    blogDescription: 'Notas sobre cómo construimos los productos y MVPs de cmonworks.',
    aboutTitle: 'Sobre mí',
    aboutDescription: 'Trayectoria, habilidades e idiomas.',
    contactTitle: 'Contacto',
    contactDescription: 'Contacta con cmonworks sobre cualquiera de nuestros productos o una posible colaboración.',
    privacyTitle: 'Política de privacidad',
    privacyDescription:
      'Información sobre el tratamiento de datos en cmonworks.com: sin cookies de rastreo y uso mínimo en el formulario de contacto.',
    notFoundTitle: 'Página no encontrada',
  },
  common: {
    now: 'hoy',
    skip: 'Saltar al contenido',
    tryIt: 'Probar',
    repo: 'Código',
    viewProject: 'Ver proyecto',
    back: 'Volver',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    externalLink: '(se abre en una pestaña nueva)',
  },
  status: {
    live: 'En producción',
    'in-progress': 'En desarrollo',
    archived: 'Archivado',
    planning: 'En planificación',
  },
  kind: {
    mvp: 'MVP',
    product: 'Producto',
  },
  nav: {
    projects: 'Productos',
    blog: 'Blog',
    about: 'Sobre mí',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    language: 'Idioma',
    homeLabel: 'cmonworks, inicio',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    privacy: 'Privacidad',
    contact: 'Contacto',
    social: 'Enlaces',
  },
  home: {
    ctaProjects: 'Ver productos',
    ctaContact: 'Contacto',
    projectsTitle: 'Productos y MVPs',
    projectsSubtitle: 'Productos digitales propios en producción y en desarrollo.',
    projectsAll: 'Ver todos los productos',
    behindTitle: 'Quién está detrás',
    aboutTitle: 'Sobre mí',
    aboutMore: 'Leer más',
    blogTitle: 'Últimas notas',
    blogAll: 'Todo el blog',
    contactTitle: 'Contacto',
    contactText: '¿Tienes dudas sobre algún producto o quieres proponernos algo? Escríbenos.',
  },
  projects: {
    title: 'Productos y MVPs',
    intro: 'Productos digitales propios y MVPs lanzados desde cmonworks.',
    year: 'Año',
    status: 'Estado',
    features: 'Qué ofrece',
    highlights: 'Lo interesante',
    stack: 'Tecnologías',
    privateNote: 'Este producto no tiene acceso público abierto en este momento.',
    all: 'Todos los productos',
    coverAlt: 'Captura de',
  },
  blog: {
    title: 'Blog',
    intro: 'Notas sobre cómo construyo mis proyectos.',
    emptyTitle: 'Aún no hay artículos',
    emptyText: 'Estoy preparando las primeras notas. Mientras tanto, puedes explorar los productos.',
    emptyCta: 'Ver productos',
    all: 'Todos los artículos',
    draft: 'Borrador',
    published: 'Publicado el',
  },
  about: {
    title: 'Sobre mí',
    timeline: 'Trayectoria',
    skills: 'Habilidades',
    languages: 'Idiomas',
    elsewhere: 'En otros sitios',
    contactCta: 'Escríbeme',
  },
  contact: {
    title: 'Contacto',
    intro: 'Cuéntanos en qué podemos ayudarte y te responderemos lo antes posible.',
    name: 'Nombre',
    email: 'Correo electrónico',
    message: 'Mensaje',
    consentBefore: 'He leído y acepto la ',
    consentLink: 'política de privacidad',
    consentAfter: '.',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    success: 'Gracias, hemos recibido tu mensaje. Te responderemos pronto.',
    error: 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.',
    networkError: 'No hay conexión con el servicio de envío. Revisa tu red e inténtalo de nuevo.',
    missingKey: 'El formulario de contacto aún no está activo. Estará disponible próximamente.',
    errName: 'Escribe tu nombre.',
    errEmail: 'Escribe un correo electrónico válido.',
    errMessage: 'Escribe un mensaje.',
    errConsent: 'Debes aceptar la política de privacidad para enviar el mensaje.',
    elsewhere: 'También en',
    subject: 'Nuevo mensaje desde cmonworks.com',
  },
  privacy: {
    title: 'Política de privacidad',
    updated: 'Última actualización: noviembre de 2026',
    intro:
      'En cmonworks.com recogemos únicamente los datos estrictamente necesarios para operar este sitio web y responder a los mensajes enviados voluntariamente a través del formulario de contacto.',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          'cmonworks, estudio independiente de productos digitales con sede en Barcelona (España). Puedes contactar con nosotros a través de la página de contacto de este sitio cuando el formulario esté activo.',
        ],
      },
      {
        heading: 'Qué datos recogemos',
        paragraphs: [
          'Este sitio web es estático: no utiliza cookies de analítica, publicidad ni rastreo de terceros, ni requiere crear una cuenta de usuario.',
          'Cuando el formulario de contacto está activo y decides enviarnos un mensaje, recogemos exclusivamente los datos que introduces voluntariamente: nombre, correo electrónico y el contenido del mensaje.',
          'Adicionalmente, el proveedor de alojamiento web puede generar registros técnicos mínimos de acceso (como dirección IP, fecha y ruta solicitada) con fines estrictamente técnicos y de seguridad.',
        ],
      },
      {
        heading: 'Finalidad y base legal',
        paragraphs: [
          'Los datos enviados mediante el formulario de contacto se utilizan únicamente para leer y responder a tu consulta, sobre la base de tu consentimiento explícito al marcar la casilla de aceptación antes del envío (art. 6.1.a del RGPD).',
        ],
      },
      {
        heading: 'Proveedores y cesión de datos',
        paragraphs: [
          'No vendemos ni cedemos tus datos a terceros con fines comerciales. Para el funcionamiento técnico del sitio recurrimos a Vercel Inc. (alojamiento web) y, cuando el formulario de contacto esté activo, a Web3Forms únicamente para reenviar tu mensaje a nuestra bandeja de entrada.',
        ],
      },
      {
        heading: 'Plazo de conservación',
        paragraphs: [
          'Conservamos los mensajes de contacto únicamente durante el tiempo necesario para atender tu consulta y gestionar las comunicaciones derivadas, o durante los plazos legalmente exigibles.',
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          'Puedes ejercer los derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad escribiéndonos a través de nuestra página de contacto. Si consideras que el tratamiento no se ajusta a la normativa, también tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).',
        ],
      },
      {
        heading: 'Otros productos de cmonworks',
        paragraphs: [
          'Los productos y MVPs accesibles desde esta página (como Visibia o Escaque) operan en sus propios dominios y disponen de sus respectivas políticas de privacidad y condiciones de uso.',
        ],
      },
    ],
    back: 'Volver al inicio',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o se ha movido.',
    back: 'Volver al inicio',
  },
}

const en: typeof es = {
  meta: {
    homeDescription:
      'cmonworks is an independent digital product studio and MVP lab based in Barcelona. Explore Visibia, Escaque, Watchprint and Quipu.',
    projectsTitle: 'Products',
    projectsDescription:
      'Digital products and MVPs from cmonworks: what each one solves and live links to try them.',
    blogTitle: 'Blog',
    blogDescription: 'Notes on how we build the products and MVPs at cmonworks.',
    aboutTitle: 'About',
    aboutDescription: 'Background, skills and languages.',
    contactTitle: 'Contact',
    contactDescription: 'Get in touch with cmonworks about any of our products or a potential collaboration.',
    privacyTitle: 'Privacy policy',
    privacyDescription:
      'How data is handled on cmonworks.com: no tracking cookies and minimal data collected via the contact form.',
    notFoundTitle: 'Page not found',
  },
  common: {
    now: 'now',
    skip: 'Skip to content',
    tryIt: 'Try it',
    repo: 'Code',
    viewProject: 'View project',
    back: 'Back',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    externalLink: '(opens in a new tab)',
  },
  status: {
    live: 'Live',
    'in-progress': 'In progress',
    archived: 'Archived',
    planning: 'Planning',
  },
  kind: {
    mvp: 'MVP',
    product: 'Product',
  },
  nav: {
    projects: 'Products',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    language: 'Language',
    homeLabel: 'cmonworks, home',
  },
  footer: {
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    contact: 'Contact',
    social: 'Links',
  },
  home: {
    ctaProjects: 'Explore products',
    ctaContact: 'Contact',
    projectsTitle: 'Products & MVPs',
    projectsSubtitle: 'Independent digital products, live or in active development.',
    projectsAll: 'View all products',
    behindTitle: 'Who is behind cmonworks',
    aboutTitle: 'About',
    aboutMore: 'Read more',
    blogTitle: 'Latest notes',
    blogAll: 'Whole blog',
    contactTitle: 'Contact',
    contactText: 'Questions about a product or want to get in touch? Send us a message.',
  },
  projects: {
    title: 'Products & MVPs',
    intro: 'Independent digital products and MVPs built at cmonworks.',
    year: 'Year',
    status: 'Status',
    features: 'What it offers',
    highlights: 'What’s interesting',
    stack: 'Tech',
    privateNote: 'This product does not have open public access at the moment.',
    all: 'All products',
    coverAlt: 'Screenshot of',
  },
  blog: {
    title: 'Blog',
    intro: 'Notes on how I build my projects.',
    emptyTitle: 'No articles yet',
    emptyText: 'I’m preparing the first notes. Meanwhile, have a look at the products.',
    emptyCta: 'Explore products',
    all: 'All articles',
    draft: 'Draft',
    published: 'Published on',
  },
  about: {
    title: 'About',
    timeline: 'Background',
    skills: 'Skills',
    languages: 'Languages',
    elsewhere: 'Elsewhere',
    contactCta: 'Get in touch',
  },
  contact: {
    title: 'Contact',
    intro: 'Tell us how we can help and we will get back to you as soon as possible.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    consentBefore: 'I have read and accept the ',
    consentLink: 'privacy policy',
    consentAfter: '.',
    submit: 'Send message',
    sending: 'Sending…',
    success: 'Thanks, we received your message. We will reply soon.',
    error: 'The message could not be sent. Please try again in a few minutes.',
    networkError: 'Could not reach the sending service. Check your connection and try again.',
    missingKey: 'The contact form is not active yet. It will be available soon.',
    errName: 'Enter your name.',
    errEmail: 'Enter a valid email address.',
    errMessage: 'Enter a message.',
    errConsent: 'You must accept the privacy policy to send the message.',
    elsewhere: 'Elsewhere',
    subject: 'New message from cmonworks.com',
  },
  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: November 2026',
    intro:
      'On cmonworks.com we only collect the minimal data required to operate this website and respond to messages voluntarily submitted through our contact form.',
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          'cmonworks, an independent digital product studio based in Barcelona, Spain. You can reach us via the contact page on this site once the contact form is active.',
        ],
      },
      {
        heading: 'What data we collect',
        paragraphs: [
          'This website is static: it does not use analytics, advertising or third-party tracking cookies, and does not require a user account.',
          'When the contact form is active and you choose to send a message, we collect only the details you voluntarily enter: your name, email address and message.',
          'In addition, our hosting provider may record minimal technical access logs (such as IP address, timestamp and requested path) strictly for operational and security purposes.',
        ],
      },
      {
        heading: 'Purpose and legal basis',
        paragraphs: [
          'Details submitted through the contact form are used solely to read and reply to your enquiry, based on your explicit consent when ticking the acceptance box before submitting (Art. 6(1)(a) GDPR).',
        ],
      },
      {
        heading: 'Service providers and sharing',
        paragraphs: [
          'We do not sell or share your data with third parties for commercial purposes. Technically, the site relies on Vercel Inc. (web hosting) and, when the contact form is active, Web3Forms solely to deliver your message to our inbox.',
        ],
      },
      {
        heading: 'Data retention',
        paragraphs: [
          'Contact messages are kept only for as long as needed to handle your enquiry and follow-up correspondence, or for any period required by law.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may request access, rectification, erasure, restriction, objection or portability of your data by writing to us through the contact page. You also have the right to lodge a complaint with the Spanish Data Protection Agency (AEPD).',
        ],
      },
      {
        heading: 'Other cmonworks products',
        paragraphs: [
          'Products and MVPs linked from this website (such as Visibia or Escaque) operate on their own domains and maintain their own privacy policies and terms.',
        ],
      },
    ],
    back: 'Back to home',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you’re looking for doesn’t exist or has moved.',
    back: 'Back to home',
  },
}

export type Dictionary = typeof es

const dictionaries: Record<Locale, Dictionary> = { es, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
