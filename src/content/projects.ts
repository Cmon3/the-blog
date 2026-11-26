import type { Project } from './types'

/**
 * BORRADOR: textos generados a partir de los README de cada proyecto.
 * Pendiente de revisión del dueño. Todo `links` está vacío y
 * `featured` es false en todos (decide el dueño).
 */
export const projects: Project[] = [
  {
    slug: 'telar',
    name: 'Telar',
    tagline: {
      es: 'Web bilingüe de consultoría, estática y sin JavaScript innecesario',
      en: 'Bilingual consultancy site: static, with almost no client-side JavaScript',
    },
    description: {
      es: 'Sitio web de una consultoría de automatización de procesos para pymes. Es estático, bilingüe (español en la raíz, inglés bajo /en/) y prioriza rendimiento y privacidad del visitante.',
      en: 'Website for a process-automation consultancy aimed at small businesses. It is static, bilingual (Spanish at the root, English under /en/) and prioritises performance and visitor privacy.',
    },
    highlights: {
      es: [
        'Astro: cero JavaScript en el navegador salvo el menú móvil',
        'Toda la copy en un único diccionario tipado: una traducción olvidada rompe el build',
        'Fuentes autoalojadas, sin CDN de terceros',
        'Archivo de newsletter con MDX y esquema validado en build',
      ],
      en: [
        'Astro: no browser JavaScript except the mobile menu',
        'All copy in one typed dictionary: a missing translation fails the build',
        'Self-hosted fonts, no third-party CDN',
        'MDX newsletter archive with a schema validated at build time',
      ],
    },
    stack: ['Astro', 'Tailwind CSS', 'MDX', 'TypeScript'],
    status: 'in-progress', // TODO(owner): confirm (¿publicada ya?)
    year: 2026, // TODO(owner): confirm
    featured: false,
    privateData: false,
  },
  {
    slug: 'quipu',
    name: 'Quipu',
    tagline: {
      es: 'Tablero Kanban para organizarme a mí y a mis agentes de IA',
      en: 'A Kanban board to organise me and my AI agents',
    },
    description: {
      es: 'Panel personal de tareas y proyectos con estética oscura estilo Spotify. Pensado como centro de coordinación entre una persona y varios agentes de IA, que leen y escriben tareas por una API con permisos mínimos.',
      en: 'A personal task and project dashboard with a dark, Spotify-style look. Built as a coordination hub between one person and several AI agents, which read and write tasks through a least-privilege API.',
    },
    highlights: {
      es: [
        'Seguridad de un solo usuario: registros desactivados y Row Level Security en Postgres',
        'Identidades separadas para cada agente, revocables de forma independiente',
        'Servidor MCP y CLI para que los agentes lo usen sin tocar la web',
        'Tiempo real con Supabase Realtime y registro de auditoría de quién cambió qué',
        'Arrastrar y soltar con dnd-kit',
      ],
      en: [
        'Single-user security: sign-ups disabled and Postgres Row Level Security',
        'Separate identity per agent, each independently revocable',
        'MCP server and CLI so agents can use it without going through the web UI',
        'Realtime updates via Supabase Realtime plus an audit log of who changed what',
        'Drag and drop with dnd-kit',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'MCP'],
    status: 'live',
    year: 2026, // TODO(owner): confirm
    featured: false,
    privateData: true,
  },
  {
    slug: 'agon',
    name: 'Agon',
    tagline: {
      es: 'Plataforma personal de entrenamiento y carga de forma',
      en: 'Personal training platform with training-load analytics',
    },
    description: {
      es: 'Panel para corredores de fondo que reúne actividades de Strava y archivos de un reloj Coros. Calcula la carga de entrenamiento (CTL, ATL, TSB) y muestra la evolución semanal. Es un MVP de uso personal.',
      en: 'Dashboard for distance runners that combines Strava activities with files from a Coros watch. It computes training load (CTL, ATL, TSB) and shows weekly progress. It is a single-user MVP.',
    },
    highlights: {
      es: [
        'OAuth con Strava y webhooks para recibir actividades nuevas',
        'Importación manual de archivos .fit y .gpx de Coros',
        'Gráfica de gestión de rendimiento (PMC) a 90 días',
      ],
      en: [
        'Strava OAuth and webhooks to receive new activities',
        'Manual import of Coros .fit and .gpx files',
        '90-day Performance Management Chart (PMC)',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Recharts'],
    status: 'in-progress', // TODO(owner): confirm (el CLAUDE.md dice que faltaba el test end-to-end)
    year: 2026, // TODO(owner): confirm
    featured: false,
    privateData: true,
  },
  {
    slug: 'tarot-mystical',
    name: 'Tarot Mystical',
    tagline: {
      es: 'Lecturas de tarot y carta natal con IA y ambiente sonoro',
      en: 'AI-assisted tarot and natal chart readings with an atmospheric soundscape',
    },
    description: {
      es: 'Aplicación de lecturas de tarot (baraja Rider-Waite-Smith) con tiradas interactivas, animaciones y sonido. También calcula cartas natales y compatibilidad entre dos personas, con interpretaciones generadas por IA.',
      en: 'A tarot reading app (Rider-Waite-Smith deck) with interactive spreads, animations and sound. It also computes natal charts and compatibility between two people, with AI-generated interpretations.',
    },
    highlights: {
      es: [
        'Cálculo astronómico local con astronomy-engine, sin APIs externas',
        'Interpretaciones de IA en streaming con cuota de uso por usuario',
        'Animaciones con Framer Motion e historial de lecturas',
      ],
      en: [
        'Local astronomical calculations with astronomy-engine, no external APIs',
        'Streaming AI interpretations with per-user usage quotas',
        'Framer Motion animations and a reading history',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Claude API'],
    status: 'in-progress', // TODO(owner): confirm
    year: 2025, // TODO(owner): confirm
    featured: false,
    // Guarda fecha/lugar de nacimiento y cuentas de usuario.
    privateData: true, // TODO(owner): confirm
  },
  {
    slug: 'reddit-digest',
    name: 'reddit-digest',
    tagline: {
      es: 'Resúmenes de Reddit con un LLM local, en tu terminal y en Telegram',
      en: 'Reddit digests summarised by a local LLM, in your terminal and on Telegram',
    },
    description: {
      es: 'Herramienta de línea de comandos que reúne subreddits, búsquedas e hilos en un panel HTML con archivo de cada ejecución. Resume las novedades con un modelo local de Ollama y avisa por Telegram. Está pensada para que otros agentes la llamen desde el shell.',
      en: 'A command-line tool that gathers subreddits, searches and threads into an HTML dashboard with an archive of every run. It summarises new posts with a local Ollama model and notifies via Telegram. It is designed so other agents can call it from the shell.',
    },
    highlights: {
      es: [
        'Solo biblioteca estándar de Python, sin dependencias',
        'Modo demonio con horario diario y detección de publicaciones ya vistas',
        'Resúmenes con modelo local: el contenido no sale de la máquina',
        'Adaptado a los cambios de acceso de Reddit con soporte OAuth',
      ],
      en: [
        'Python standard library only, no dependencies',
        'Daemon mode with a daily schedule and seen-post tracking',
        'Local-model summaries: content stays on the machine',
        'Adapted to Reddit access changes with OAuth support',
      ],
    },
    stack: ['Python', 'Ollama', 'Telegram Bot API'],
    // El README indica que el modo anónimo dejó de funcionar; solo OAuth.
    status: 'in-progress', // TODO(owner): confirm (¿archived?)
    year: 2025, // TODO(owner): confirm
    featured: false,
    privateData: false,
  },
  {
    slug: 'hucha',
    name: 'Hucha',
    tagline: {
      es: 'Analizador de finanzas personales con IA local y privacidad total',
      en: 'Personal finance analyser with a local LLM and full privacy',
    },
    description: {
      es: 'Aplicación autoalojada que importa movimientos bancarios desde CSV, los categoriza con un modelo de lenguaje local y responde preguntas en lenguaje natural sobre tus gastos. Ningún dato sale de tu máquina.',
      en: 'A self-hosted app that imports bank transactions from CSV, categorises them with a local language model and answers natural-language questions about your spending. No data leaves your machine.',
    },
    highlights: {
      es: [
        'Categorización y consultas con Ollama, sin servicios en la nube',
        'Se ejecuta en Docker y escucha solo en 127.0.0.1',
        'Autenticación básica y protección CSRF por cabecera en las peticiones que modifican datos',
      ],
      en: [
        'Categorisation and queries via Ollama, no cloud services',
        'Runs in Docker and binds to 127.0.0.1 only',
        'Basic auth and header-based CSRF protection on state-changing requests',
      ],
    },
    stack: ['Python', 'FastAPI', 'SQLite', 'Ollama', 'Docker'],
    status: 'in-progress', // TODO(owner): confirm
    year: 2025, // TODO(owner): confirm
    featured: false,
    privateData: true,
  },
  {
    slug: 'atalaya',
    name: 'Atalaya',
    tagline: {
      es: 'Agente de IA que vigila ofertas de empleo y prepara candidaturas',
      en: 'AI agent that watches job listings and prepares applications',
    },
    description: {
      es: 'Plataforma que recoge ofertas de portales españoles y europeos, las puntúa según un perfil y adapta el CV a cada una. Siempre hay una persona que aprueba el envío final y no automatiza sitios cuyas condiciones lo prohíben.',
      en: 'A platform that collects listings from Spanish and European job boards, scores them against a profile and tailors the CV for each one. A human always approves the final submission, and it never automates sites whose terms forbid it.',
    },
    highlights: {
      es: [
        'Conectores para Adzuna y los tableros de Greenhouse, Lever y Ashby, con deduplicación',
        'Puntuación con un modelo barato y redacción de documentos con uno más capaz',
        'Superficie de herramientas del agente reducida: lo determinista es código normal',
        'CV renderizado a PDF con Typst',
      ],
      en: [
        'Connectors for Adzuna and Greenhouse, Lever and Ashby boards, with deduplication',
        'Scoring with a cheap model and document writing with a more capable one',
        'Narrow agent tool surface: deterministic work is plain code',
        'CV rendered to PDF with Typst',
      ],
    },
    stack: ['Python', 'Claude Agent SDK', 'FastAPI', 'PostgreSQL', 'APScheduler', 'Playwright', 'Typst'],
    status: 'in-progress',
    year: 2026, // TODO(owner): confirm
    featured: false,
    privateData: true,
  },
  {
    slug: 'growth',
    name: 'Growth',
    tagline: {
      es: 'Motor que convierte datos reales de una app en contenido, con revisión humana',
      en: 'Engine that turns real app data into content, with human review',
    },
    description: {
      es: 'Genera guías, publicaciones y vídeos cortos a partir de datos verificables de cada app. Un formato solo puede afirmar lo que figura en los hechos de origen y nada se publica sin aprobación de una persona.',
      en: 'Generates guides, posts and short videos from verifiable data about each app. A format can only claim what is in the source facts, and nothing is published without human approval.',
    },
    highlights: {
      es: [
        'Núcleo independiente de la marca: todo recibe un objeto Brand',
        'Máquina de estados que impide publicar sin aprobación humana',
        'TypeScript ejecutado directamente con Node, sin paso de compilación',
        'Validación de datos con zod y etiquetado de contenido generado por IA',
      ],
      en: [
        'Brand-agnostic core: everything receives a Brand object',
        'State machine that blocks publishing without human approval',
        'TypeScript run directly by Node, no build step',
        'zod validation and labelling of AI-generated content',
      ],
    },
    stack: ['TypeScript', 'Node.js', 'zod', 'Claude API', 'GitHub Actions'],
    status: 'in-progress', // TODO(owner): confirm
    year: 2026, // TODO(owner): confirm
    featured: false,
    privateData: false,
  },
  {
    slug: 'terminal-velocity',
    name: 'Terminal Velocity',
    tagline: {
      es: 'Una novela de 100.000 palabras escrita por agentes de IA autónomos',
      en: 'A 100,000-word novel written by autonomous AI agents',
    },
    description: {
      es: 'Experimento de escritura creativa en el que diez agentes especializados escribieron una novela completa a lo largo de dos meses. El proceso quedó documentado y el libro está publicado.',
      en: 'A creative-writing experiment in which ten specialised agents wrote a full novel over two months. The process was documented and the book is published.',
    },
    highlights: {
      es: [
        'Diez agentes con roles distintos: especificaciones, producción, gestión...',
        'Coordinación mediante archivos compartidos y registros de trabajo',
        'Proceso transparente y documentado',
      ],
      en: [
        'Ten agents with distinct roles: specifications, production, management and more',
        'Coordination through shared files and working logs',
        'Transparent, documented process',
      ],
    },
    stack: ['KinOS', 'Markdown', 'Multi-agent systems'],
    status: 'archived',
    year: 2025, // TODO(owner): confirm. TODO(owner): ¿fue tuyo o un fork? el README habla de "our"
    featured: false,
    privateData: false,
  },
  {
    slug: 'mindful-meals',
    name: 'Mindful Meals',
    tagline: {
      es: 'Plataforma para compartir comida y reducir el desperdicio',
      en: 'A platform for sharing food and reducing waste',
    },
    description: {
      es: 'Proyecto final de grupo en MigraCode. Permite registrar la comida que se compra y la que sobra, y conecta a personas y familias que la necesitan con quien puede compartirla.',
      en: 'Final group project at MigraCode. It lets people log the food they buy and what is left over, and connects people and families in need with those who can share.',
    },
    highlights: {
      es: [
        'Aplicación completa: cliente React y API Express separados',
        'Autenticación con JWT y subida de imágenes con multer',
        'Modelos con Sequelize sobre PostgreSQL',
        'Trabajo en equipo en un bootcamp',
      ],
      en: [
        'Full-stack app: separate React client and Express API',
        'JWT authentication and image uploads with multer',
        'Sequelize models on PostgreSQL',
        'Team project built during a bootcamp',
      ],
    },
    stack: ['React', 'Express', 'Sequelize', 'PostgreSQL', 'JWT'],
    status: 'archived',
    year: 2021, // TODO(owner): confirm
    featured: false,
    privateData: false, // TODO(owner): confirm (tiene cuentas de usuario, pero es proyecto de bootcamp)
  },
]

/** Todos los proyectos, en el orden en que están escritos arriba. */
export function getProjects(): Project[] {
  return projects
}

/** Solo los marcados `featured: true` (para la home). */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
