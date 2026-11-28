# cmonworks · Laboratorio de MVPs de Simón Luque

Escaparate del laboratorio de MVPs ([cmonworks.com](https://cmonworks.com)) y portfolio personal bilingüe (ES en la raíz, EN bajo `/en/`). Next.js 16 (App Router) + React 19 + Tailwind v4, todo estático.

## Rutas

`/` · `/projects` (Laboratorio) · `/projects/[slug]` · `/blog` · `/blog/[slug]` · `/about` · `/contact` · `/privacy` (más `/sitemap.xml`, `/robots.txt`, favicon e imagen Open Graph). Las mismas rutas existen bajo `/en/`.

## Dónde está cada cosa

- `src/content/site.ts`: marca (`cmonworks`), nombre, rol, enlaces, textos de "sobre mí", trayectoria y habilidades.
- `src/content/projects.ts`: catálogo del laboratorio (un MVP o producto nuevo = una entrada en el array).
- `content/posts/{es,en}/*.mdx`: artículos del blog.
- `src/i18n/dictionaries.ts`: textos de la interfaz (ES es la fuente; EN tiene el mismo tipo, así que una traducción olvidada rompe el build).
- `src/app/globals.css`: colores y tipografía (variables CSS; modo oscuro automático).

## Añadir un MVP o producto

Copia una entrada de `src/content/projects.ts`, rellena los textos en `es` y `en` y ajusta `slug`, `kind` (`'mvp'` o `'product'`), `status`, `links`, `privateData`, `featured` y `hidden`. Los proyectos con `hidden: true` no se publican ni entran en el sitemap; los proyectos con `privateData: true` nunca muestran enlace a demo. Guía detallada en `content/README.md`.

## Añadir un post

Crea `content/posts/es/<slug>.mdx` (y la versión en `content/posts/en/`) con el frontmatter `title`, `date`, `excerpt`, `tags` y, opcionalmente, `draft: true`. Los borradores solo se ven en desarrollo.

## Variables de entorno

Copia `.env.local.example` a `.env.local`:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: clave de [Web3Forms](https://web3forms.com) para el formulario de contacto (es pública por diseño). Sin ella, `/contact` muestra un aviso en lugar del formulario.
- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio (canónicas, sitemap, Open Graph). Por defecto `https://cmonworks.com`.

## Comandos

```bash
npm run dev     # localhost:3000
npm run build   # build de producción (comprueba tipos)
npm start       # sirve el build
npm run lint
```

## Pendiente del dueño

- Política de privacidad (`/privacy` es un marcador; contenido pendiente de revisión legal, RGPD/LSSI).
- `site.photo` en `src/content/site.ts` (hasta entonces se muestran las iniciales).
- Confirmar la URL de LinkedIn y configurar `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` en Vercel para activar el formulario de contacto.
- Revisión de nombre/marca de Chirimoya (actualmente oculta con `hidden: true` en `src/content/projects.ts`).
