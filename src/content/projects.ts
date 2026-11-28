import type { Project } from './types'

/**
 * Catálogo del estudio/laboratorio cmonworks: productos propios y MVPs.
 * Añadir un MVP nuevo = copiar una entrada en este array.
 * El orden del array define el orden de visualización (el primero destaca en grande).
 *
 * Notas:
 * - `hidden: true` oculta un proyecto del sitio público, sitemap y rutas estáticas.
 * - `privateData: true` impide mostrar enlace a una instancia en vivo.
 * - `features` se muestra en la web pública del estudio (orientado a cliente, sin stack).
 * - `highlights` y `stack` se conservan solo para cuando `PERSONAL_PORTFOLIO=true`.
 */
export const projects: Project[] = [
  {
    slug: 'visibia',
    name: 'Visibia',
    kind: 'mvp',
    tagline: {
      es: '¿Te recomienda la IA? Auditoría de visibilidad en ChatGPT y Gemini para negocios locales',
      en: 'Does AI recommend you? Visibility audit in ChatGPT and Gemini for local businesses',
    },
    description: {
      es: 'Auditoría gratuita de visibilidad en IA para negocios locales. Comprueba si ChatGPT, Gemini y Perplexity recomiendan tu negocio en tu ciudad, mide tu porcentaje de aparición frente a competidores y entrega 5 acciones concretas para mejorar.',
      en: 'A free AI visibility audit for local businesses. It checks whether ChatGPT, Gemini and Perplexity recommend your business in your city, measures your mention rate against competitors and delivers 5 concrete actions to improve.',
    },
    features: {
      es: [
        'Consultas en ChatGPT, Gemini y Perplexity adaptadas al sector y la ciudad de cada negocio',
        'Porcentaje de aparición, detección de competidores recomendados y plan priorizado con 5 acciones prácticas',
        'Informe claro, compartible e imprimible pensado para negocios locales, sin jerga técnica',
        'Acceso directo y gratuito en visibia.cmonworks.com',
      ],
      en: [
        'Queries across ChatGPT, Gemini and Perplexity tailored to each business category and city',
        'Visibility rate, automatic detection of recommended competitors and a prioritised 5-action plan',
        'Clear, shareable and print-ready report designed for local business owners without technical jargon',
        'Free direct access at visibia.cmonworks.com',
      ],
    },
    highlights: {
      es: [
        'Consultas multi-modelo (ChatGPT, Gemini y Perplexity) adaptadas al sector y la ciudad de cada negocio',
        'Porcentaje de aparición, detección de competidores recomendados y plan priorizado con 5 acciones prácticas',
        'Informe claro, compartible e imprimible pensado para negocios locales, sin jerga técnica',
        'Primer MVP público del laboratorio cmonworks, desplegado en visibia.cmonworks.com',
      ],
      en: [
        'Multi-model queries (ChatGPT, Gemini and Perplexity) tailored to each business category and city',
        'Visibility rate, automatic detection of recommended competitors and a prioritised 5-action plan',
        'Clear, shareable and print-ready report designed for local business owners without technical jargon',
        'First public MVP from the cmonworks lab, live at visibia.cmonworks.com',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'ChatGPT', 'Gemini', 'Perplexity'],
    status: 'live',
    year: 2026,
    links: { demo: 'https://visibia.cmonworks.com' },
    featured: true,
    privateData: false,
  },
  {
    slug: 'escaque',
    name: 'Escaque',
    kind: 'product',
    tagline: {
      es: 'Tu tutor de ajedrez que habla: dicta jugadas y aprende con un motor de verdad',
      en: 'A chess tutor that talks: dictate your moves and learn from a real engine',
    },
    description: {
      es: 'Aplicación web para aprender ajedrez en español. Juegas contra rivales adaptados a tu nivel, dictas las jugadas por voz y un tutor con IA te explica por qué una jugada es mejor que otra basándose siempre en el análisis real del motor, sin inventar variantes.',
      en: 'A web app for learning chess in Spanish. You play against opponents matched to your level, dictate your moves by voice and an AI tutor explains why one move beats another based strictly on real engine analysis, never inventing lines.',
    },
    features: {
      es: [
        'Análisis de partidas en directo desde el navegador, sin instalar nada',
        'Un tutor con IA que explica las jugadas apoyándose siempre en el análisis real del motor',
        'Rivales con personalidad y distintos niveles de juego, de 400 a 2000 Elo',
        'Dictado de jugadas por voz en español («caballo efe tres», «enroque corto») y explicaciones habladas',
        'Tus partidas y tu progreso se guardan en tu dispositivo; crear cuenta es opcional',
      ],
      en: [
        'Live game analysis right in the browser, with nothing to install',
        'An AI tutor that explains moves grounded strictly in real engine analysis',
        'Opponents with distinct playing styles calibrated from 400 to 2000 Elo',
        'Spanish voice input for moves ("caballo efe tres", "enroque corto") and spoken explanations',
        'Games and progress stay on your device; creating an account is optional',
      ],
    },
    highlights: {
      es: [
        'Stockfish 18 en WebAssembly dentro de un Web Worker: el análisis se ejecuta en el navegador',
        'El LLM explica, el motor evalúa: el tutor recibe líneas y evaluaciones del motor y no puede afirmar nada que este no haya analizado',
        'Bots con personalidad y errores probabilísticos por tipo (error grave, imprecisión, mate no visto) calibrados por Elo, de 400 a 2000',
        'Dictado de jugadas en español («caballo efe tres», «enroque corto») y tutor con voz mediante la Web Speech API',
        'Libros de apertura y puzzles validados con chess.js en el build: una línea ilegal rompe la compilación',
        'Local primero: partidas y progreso en el navegador; la cuenta es opcional',
      ],
      en: [
        'Stockfish 18 compiled to WebAssembly in a Web Worker: analysis runs in the browser',
        'The LLM explains, the engine evaluates: the tutor gets lines and evaluations from the engine and cannot claim anything it did not analyse',
        'Bots with personality and probabilistic mistakes by type (blunder, error, inaccuracy, missed mate) calibrated by Elo, from 400 to 2000',
        'Spanish voice input for moves ("caballo efe tres", "enroque corto") and a spoken tutor via the Web Speech API',
        'Opening books and puzzles validated with chess.js at build time: an illegal line breaks the build',
        'Local-first: games and progress stay in the browser; an account is optional',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Stockfish', 'chess.js', 'Web Speech API', 'Supabase', 'Claude API'],
    status: 'live',
    year: 2026,
    links: { demo: 'https://escaque.app' },
    featured: true,
    // Producto público: la app en vivo es justo lo que queremos que prueben.
    privateData: false,
  },
  {
    slug: 'chirimoya',
    name: 'Chirimoya',
    kind: 'product',
    tagline: {
      es: 'Bloc de notas de reuniones con IA, local primero',
      en: 'A local-first AI notepad for meetings',
    },
    description: {
      es: 'Aplicación de escritorio que transcribe tus reuniones en directo y las convierte en notas limpias mientras tú te concentras en la conversación. El historial vive en tu equipo y las notas se generan en local.',
      en: 'A desktop app that transcribes your meetings live and turns them into clean notes while you focus on the conversation. History lives on your computer and notes are generated locally.',
    },
    features: {
      es: [
        'Transcripción en directo de reuniones mientras te concentras en la conversación',
        'Generación automática de notas claras y estructuradas en tu propio equipo',
        'Privacidad por defecto: tu historial permanece en local',
      ],
      en: [
        'Live meeting transcription while you stay focused on the conversation',
        'Automatic generation of clear, structured notes on your own computer',
        'Private by default: your history stays local',
      ],
    },
    highlights: {
      es: [
        'Captura micrófono y audio del sistema y lo convierte a PCM de 16 kHz con un AudioWorklet para la transcripción en streaming',
        'Notas generadas con Ollama en local; transcripción con Deepgram y proveedor local con whisper.cpp previsto',
        'Contrato IPC único y tipado entre procesos: el renderer no toca Node ni los secretos',
        'Editor enriquecido con Tiptap y almacenamiento en SQLite local',
      ],
      en: [
        'Captures microphone and system audio and converts it to 16 kHz PCM with an AudioWorklet for streaming transcription',
        'Notes generated locally with Ollama; transcription via Deepgram, with a local whisper.cpp provider planned',
        'A single typed IPC contract between processes: the renderer never touches Node or secrets',
        'Rich-text editor with Tiptap and local SQLite storage',
      ],
    },
    stack: ['Electron', 'TypeScript', 'React', 'Tiptap', 'SQLite', 'Ollama', 'Deepgram'],
    status: 'in-progress',
    year: 2026,
    featured: false,
    // Oculto temporalmente mientras se revisa nombre y marca.
    hidden: true,
    // Contenido de reuniones (voz y transcripciones): sensible; no se muestra demo en vivo.
    privateData: true,
  },
  {
    slug: 'watchprint',
    name: 'Watchprint',
    kind: 'product',
    tagline: {
      es: 'Descubre en qué se va tu tiempo en YouTube y ponte límites que se cumplan',
      en: 'See where your YouTube time goes and set limits that stick',
    },
    description: {
      es: 'Extensión para el navegador y panel web que miden cuánto tiempo pasas en YouTube: por día, semana y mes, por categoría y por canal. Permite fijar límites blandos o duros, funciona sin cuenta y sin conexión, y ofrece sincronización opcional entre ordenadores.',
      en: 'A browser extension and web dashboard that measure how much time you spend on YouTube: per day, week and month, per category and per channel. You can set soft or hard limits, use it offline without an account, and optionally sync across computers.',
    },
    features: {
      es: [
        'Mide tu tiempo real en YouTube por día, semana, mes, canal y categoría',
        'Permite fijar límites blandos o duros para cumplir tus objetivos de uso',
        'Distingue ver vídeos, escuchar en segundo plano y anuncios para contar solo el tiempo real',
        'Propone categorías a partir de tus temas habituales y tú decides si aceptarlas',
        'Funciona sin cuenta y sin conexión, con sincronización opcional entre ordenadores',
      ],
      en: [
        'Measures your real YouTube time by day, week, month, channel and category',
        'Lets you set soft or hard limits to stick to your usage goals',
        'Tells watching, background listening and ads apart so only active watch time counts',
        'Suggests categories from recurring topics while leaving you in control',
        'Works offline with no account, with optional sync across computers',
      ],
    },
    highlights: {
      es: [
        'Local primero: el historial vive en IndexedDB y la extensión funciona sin cuenta',
        'Sincronización bidireccional idempotente con cursores y resolución de conflictos por tabla',
        'Cada tabla aislada por usuario con Row Level Security desde la primera migración, probada con PGlite',
        'Distingue ver, escuchar en segundo plano y anuncios; solo el primero cuenta para los límites',
        'La IA propone categorías a partir de temas repetidos y es el usuario quien decide',
      ],
      en: [
        'Local-first: history lives in IndexedDB and the extension works with no account',
        'Idempotent two-way sync with cursors and per-table conflict resolution',
        'Every table isolated per user with Row Level Security from the first migration, tested with PGlite',
        'Tells watching, background listening and ads apart; only watching counts toward limits',
        'AI proposes categories from repeated topics, and the user decides',
      ],
    },
    stack: ['Chrome Extension (MV3)', 'TypeScript', 'IndexedDB', 'Next.js', 'Supabase', 'PostgreSQL', 'YouTube Data API'],
    status: 'in-progress',
    year: 2026,
    featured: true,
    // Historial de visionado y cuentas de usuario en un backend alojado.
    privateData: true,
  },
  {
    slug: 'quipu',
    name: 'Quipu',
    kind: 'product',
    tagline: {
      es: 'Tablero Kanban para coordinar tareas entre personas y agentes de IA',
      en: 'A Kanban board to coordinate tasks between people and AI agents',
    },
    description: {
      es: 'Panel de tareas y proyectos diseñado para coordinar el trabajo entre personas y agentes de IA. Cada agente consulta y actualiza tareas con permisos mínimos y un registro claro de cada cambio.',
      en: 'A task and project dashboard designed to coordinate work between people and AI agents. Each agent reads and updates tasks with least-privilege permissions and a clear log of every change.',
    },
    features: {
      es: [
        'Tablero visual de tareas y proyectos con organización por columnas',
        'Espacio de coordinación compartido entre personas y agentes de IA',
        'Permisos separados para cada agente, revocables de forma independiente',
        'Actualizaciones en tiempo real e historial de quién realizó cada cambio',
      ],
      en: [
        'Visual task and project board organised by columns',
        'Shared coordination workspace for people and AI agents',
        'Separate permissions for each agent, independently revocable',
        'Real-time updates and an audit history of who made each change',
      ],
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
    year: 2026,
    featured: true,
    privateData: true,
  },
]

/** Todos los proyectos visibles, en el orden en que están escritos arriba. */
export function getProjects(): Project[] {
  return projects.filter((p) => !p.hidden)
}

/** Solo los visibles y marcados `featured: true` (para la home). */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => !p.hidden && p.featured)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => !p.hidden && p.slug === slug)
}
