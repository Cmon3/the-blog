# cmonworks · Estudio independiente de productos digitales y MVPs

Web del estudio y laboratorio de productos digitales ([cmonworks.com](https://cmonworks.com)), bilingüe (ES en la raíz, EN bajo `/en/`). Next.js 16 (App Router) + React 19 + Tailwind v4.

## Rutas públicas (modo estudio, por defecto)

`/` · `/projects` · `/projects/[slug]` · `/contact` · `/privacy` (más `/sitemap.xml`, `/robots.txt`, favicon e imagen Open Graph). Las mismas rutas existen bajo `/en/`.

## Portafolio personal desactivado tras feature flag

El contenido personal (CV, trayectoria, habilidades, enlaces personales, blog y stack técnico) **se conserva íntegro en el repositorio**, pero queda desactivado por defecto con `PERSONAL_PORTFOLIO=false`:

- `src/lib/features.ts`: flag `PERSONAL_PORTFOLIO_ENABLED` (`process.env.PERSONAL_PORTFOLIO === 'true'`).
- `src/content/personal.ts`: datos personales, bio, trayectoria, habilidades, idiomas y enlaces.
- `src/app/[locale]/about/page.tsx`, `src/app/[locale]/blog/page.tsx`, `src/app/[locale]/blog/[slug]/page.tsx`: devuelven 404 (también interceptados en `src/proxy.ts`) y quedan fuera de `src/app/sitemap.ts`.
- `content/posts/{es,en}/*.mdx`: borradores/artículos del blog personal.
- `src/components/Avatar.tsx`, `src/components/SocialLinks.tsx`, `src/components/StackChips.tsx`, `src/components/PostCard.tsx`: componentes del modo portafolio personal.
- `highlights` y `stack` en `src/content/projects.ts`: solo se muestran cuando `PERSONAL_PORTFOLIO=true`.

Para reactivarlo en el futuro (por ejemplo, en un dominio personal), basta con definir `PERSONAL_PORTFOLIO=true` en el entorno de build.

## Dónde está cada cosa

- `src/content/site.ts`: marca y textos públicos neutros del estudio `cmonworks`.
- `src/content/personal.ts`: datos personales del portafolio (inactivos por defecto).
- `src/content/projects.ts`: catálogo de productos y MVPs (`features` para modo estudio; `highlights` y `stack` para modo portafolio).
- `src/i18n/dictionaries.ts`: textos de la interfaz (ES es la fuente; EN tiene el mismo tipo, así que una traducción olvidada rompe el build).
- `src/app/globals.css`: colores y tipografía (variables CSS; modo oscuro automático).

## Añadir un MVP o producto

Copia una entrada de `src/content/projects.ts`, rellena los textos en `es` y `en` y ajusta `slug`, `kind` (`'mvp'` o `'product'`), `status`, `links`, `privateData`, `featured` y `hidden`. Los proyectos con `hidden: true` no se publican ni entran en el sitemap; los proyectos con `privateData: true` nunca muestran enlace a demo. Guía detallada en `content/README.md`.

## Variables de entorno

Copia `.env.local.example` a `.env.local`:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: clave de [Web3Forms](https://web3forms.com) para el formulario de contacto (es pública por diseño). Si falta, el formulario avisa de que aún no está activo en lugar de fallar.
- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio (canónicas, sitemap, Open Graph). Por defecto `https://cmonworks.com`.
- `PERSONAL_PORTFOLIO`: `'true'` para reactivar las rutas y contenido del portafolio personal. Por defecto desactivado (`false`).

## Comandos

```bash
npm run dev     # localhost:3000
npm run build   # build de producción (comprueba tipos)
npm start       # sirve el build
npm run lint
```
