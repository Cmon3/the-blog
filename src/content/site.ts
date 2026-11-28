import type { Localized } from './types'

/**
 * Datos públicos del estudio cmonworks.
 * Por qué: este archivo es seguro para componentes cliente y metadatos públicos;
 * no contiene datos personales (esos viven en `src/content/personal.ts` bajo el
 * flag `PERSONAL_PORTFOLIO`).
 */

export const site = {
  brand: 'cmonworks',
  domain: 'cmonworks.com',
  /** Etiqueta del estudio/laboratorio en la portada y metadatos. */
  labLabel: {
    es: 'Estudio de productos digitales',
    en: 'Digital product studio',
  } satisfies Localized<string>,
  /** Título completo de la portada del estudio para SEO. */
  homeTitle: {
    es: 'cmonworks · Estudio independiente de productos digitales y MVPs',
    en: 'cmonworks · Independent digital product studio & MVP lab',
  } satisfies Localized<string>,
  /** Subtítulo corto bajo la marca en la portada. */
  subtitle: {
    es: 'Productos digitales propios y MVPs · Barcelona',
    en: 'Independent digital products & MVPs · Barcelona',
  } satisfies Localized<string>,
  /** Descripción breve del escaparate en la home. */
  tagline: {
    es: 'Diseñamos, lanzamos y operamos productos digitales propios y MVPs pensados para resolver problemas concretos.',
    en: 'We design, launch and operate independent digital products and MVPs built to solve concrete problems.',
  } satisfies Localized<string>,
  /** Línea neutra de "quién está detrás" para la página pública del estudio. */
  behind: {
    es: 'cmonworks es un estudio independiente que diseña y lanza productos digitales desde Barcelona.',
    en: 'cmonworks is an independent studio that designs and ships digital products from Barcelona.',
  } satisfies Localized<string>,
  location: { es: 'Barcelona', en: 'Barcelona' } satisfies Localized<string>,
} as const
