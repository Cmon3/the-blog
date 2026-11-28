import type { Localized } from './types'

/**
 * Datos personales y de perfil del sitio, en un único sitio.
 * Por qué: el nombre, los enlaces y los textos "sobre mí" aparecen en varias
 * páginas (home, about, footer, metadatos SEO). Si viven aquí, cambiarlos es
 * tocar un fichero, no buscar en el JSX.
 *
 * BORRADOR: textos redactados a partir del perfil de LinkedIn. Revisar antes de publicar.
 */

export const site = {
  brand: 'cmonworks',
  domain: 'cmonworks.com',
  name: 'Simón Luque',
  /** Etiqueta del laboratorio en la cabecera, hero y metadatos. */
  labLabel: {
    es: 'Laboratorio de MVPs',
    en: 'MVP Lab',
  } satisfies Localized<string>,
  /** Título completo de la portada para SEO. */
  homeTitle: {
    es: 'cmonworks · Laboratorio de MVPs de Simón Luque',
    en: 'cmonworks · MVP Lab by Simón Luque',
  } satisfies Localized<string>,
  /** Rol corto bajo el nombre. */
  role: {
    es: 'Automatización, datos y producto',
    en: 'Automation, data and product',
  } satisfies Localized<string>,
  /** Descripción breve del escaparate en la home. */
  tagline: {
    es: 'Laboratorio donde diseño, construyo y publico MVPs y productos propios con IA, automatización y datos.',
    en: 'A lab where I design, build and ship MVPs and independent products with AI, automation and data.',
  } satisfies Localized<string> as Localized<string> | null,
  location: { es: 'Barcelona', en: 'Barcelona' } satisfies Localized<string>,
  /** Ruta bajo /public. null → se muestran las iniciales. */
  photo: null as string | null, // TODO(owner): añadir /public/me.jpg y poner '/me.jpg'
  links: {
    github: 'https://github.com/Cmon3',
    linkedin: 'https://www.linkedin.com/in/simon-luquegonzalez', // TODO(owner): confirmar URL exacta
  },
} as const

export type TimelineStage = {
  period: string
  title: Localized<string>
  text: Localized<string>
}

export const about = {
  intro: {
    es: [
      'Empecé en un laboratorio. Me formé como científico biomédico, hice un máster en Biología Molecular y Biomedicina y pasé años entre análisis clínicos, investigación y farmacovigilancia. De ahí me quedó una forma de trabajar: descomponer un sistema complejo hasta entender cómo encaja cada pieza.',
      'Hoy aplico eso al software. Trabajo en automatización de CRM y datos, y en cmonworks construyo y lanzo MVPs y productos propios: una auditoría de visibilidad en IA para negocios locales (Visibia), un tutor de ajedrez por voz (Escaque) o una extensión para entender tu tiempo en YouTube. Aprendo construyendo y me interesa un poco de todo: IA, seguridad, producto y emprendimiento.',
    ],
    en: [
      'I started out in a lab. I trained as a biomedical scientist, earned a master’s in Molecular Biology and Biomedicine and spent years across clinical diagnostics, research and pharmacovigilance. It left me with a way of working: break a complex system down until you understand how every piece fits.',
      'Today I apply that to software. I work in CRM and data automation, and at cmonworks I build and ship MVPs and independent products: an AI visibility audit for local businesses (Visibia), a voice-driven chess tutor (Escaque) and an extension that shows where your YouTube time goes. I learn by building, and I’m interested in a little bit of everything: AI, security, product and entrepreneurship.',
    ],
  } satisfies Localized<string[]>,

  timeline: [
    {
      period: '2009 – 2019',
      title: { es: 'Ciencia biomédica', en: 'Biomedical science' },
      text: {
        es: 'Laboratorio clínico, investigación en virología y cardiología (CRISPR en cardiomiocitos) y máster en la Universitat de Girona.',
        en: 'Clinical lab work, research in virology and cardiology (CRISPR in cardiomyocytes) and a master’s at the University of Girona.',
      },
    },
    {
      period: '2017 – 2025',
      title: { es: 'Datos y operaciones', en: 'Data and operations' },
      text: {
        es: 'Farmacovigilancia, evaluación de calidad para modelos de machine learning, y después gestión de proyectos y datos en una ONG educativa: pipelines con Make y Airtable, CRM y dashboards de KPIs.',
        en: 'Pharmacovigilance, quality rating for machine-learning models, then project and data management at an education non-profit: Make and Airtable pipelines, CRM and KPI dashboards.',
      },
    },
    {
      period: '2025 – ',
      title: { es: 'Automatización y producto', en: 'Automation and product' },
      text: {
        es: 'Ingeniero de automatización de CRM (SQL, SSJS, AMPscript, Salesforce Marketing Cloud) y productos propios con Next.js, Supabase e IA.',
        en: 'CRM automation engineer (SQL, SSJS, AMPscript, Salesforce Marketing Cloud) and my own products built with Next.js, Supabase and AI.',
      },
    },
  ] satisfies TimelineStage[],

  skills: [
    { group: { es: 'Producto y web', en: 'Product & web' }, items: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Electron'] },
    { group: { es: 'Datos y automatización', en: 'Data & automation' }, items: ['SQL', 'Python', 'Salesforce Marketing Cloud', 'Make', 'Airtable'] },
    { group: { es: 'IA', en: 'AI' }, items: ['Claude API', 'Ollama', 'MCP', 'Agentes'] },
  ] satisfies { group: Localized<string>; items: string[] }[],

  languages: {
    es: ['Español (nativo)', 'Inglés (profesional)', 'Catalán (profesional)', 'Alemán (básico)'],
    en: ['Spanish (native)', 'English (professional)', 'Catalan (professional)', 'German (basic)'],
  } satisfies Localized<string[]>,

  offline: {
    es: 'Fuera de la pantalla: barista profesional, corredor, ciclista y jugador de ajedrez (de ahí Escaque).',
    en: 'Away from the screen: professional barista, runner, cyclist and chess player (hence Escaque).',
  } satisfies Localized<string>,
}
