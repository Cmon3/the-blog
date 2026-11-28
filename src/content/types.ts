import type { Locale } from '@/i18n/config'

/**
 * Un valor que existe en todos los idiomas del sitio.
 * Por qué: si añades un idioma a `locales`, TypeScript te marca cada texto
 * que falta traducir, en lugar de descubrirlo en producción.
 */
export type Localized<T> = Record<Locale, T>

export type ProjectStatus = 'live' | 'in-progress' | 'archived' | 'planning'

export type ProjectKind = 'mvp' | 'product'

export type Project = {
  /** Identificador para la URL (/projects/<slug>). Solo [a-z0-9-]. */
  slug: string
  name: string
  /** Clasificación opcional en el laboratorio (MVP o producto). */
  kind?: ProjectKind
  tagline: Localized<string>
  /** 2-4 frases, tono sobrio: qué es y para quién. */
  description: Localized<string>
  /** Lo técnicamente interesante: lo que un reclutador/ingeniero querría leer. */
  highlights: Localized<string[]>
  stack: string[]
  status: ProjectStatus
  year: number
  links?: {
    demo?: string
    repo?: string
    other?: { label: Localized<string>; url: string }[]
  }
  /** Ruta bajo /public/projects/, p. ej. "/projects/quipu.png". */
  cover?: string
  /** El dueño decide qué proyectos destacar en la home. */
  featured: boolean
  /**
   * true → proyecto oculto (no aparece en listas, home, sitemap ni rutas públicas).
   * Útil para proyectos en revisión de nombre, marca o antes de publicar.
   */
  hidden?: boolean
  /**
   * true → la app maneja datos personales/financieros/de acceso.
   * Nunca se muestra enlace a una instancia en vivo ni login:
   * solo descripción y capturas (sin datos reales).
   */
  privateData: boolean
}
