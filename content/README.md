# Contenido del sitio

Todo el texto vive aquí o en `src/content/`. No hace falta tocar componentes.

## Añadir un proyecto

1. Abre `src/content/projects.ts` y copia una entrada existente al final de la lista.
2. Rellena todos los campos. Los textos van en español **y** en inglés (`es` / `en`); si falta uno, TypeScript da error.
3. `slug`: solo minúsculas, números y guiones. Es la URL del proyecto.
4. `status`: `live`, `in-progress`, `archived` o `planning`.
5. `featured: true` lo muestra en la home.
6. `privateData: true` si la app maneja datos personales, financieros o de acceso: nunca pongas un enlace a la instancia en vivo, solo descripción y capturas sin datos reales.
7. `links`: `demo`, `repo` y `other` son opcionales; déjalos fuera si no hay enlace.
8. `cover` (opcional): guarda la imagen en `public/projects/` y pon `"/projects/nombre.png"`.
9. Nunca incluyas claves, URLs internas, nombres de clientes ni precios.

Busca los comentarios `TODO(owner)` en `projects.ts`: son dudas pendientes de confirmar.

## Añadir un post

1. Crea `content/posts/es/<slug>.mdx` y, para la versión inglesa, `content/posts/en/<slug>.mdx`. El slug puede diferir entre idiomas; solo `[a-z0-9-]`.
2. Empieza con el frontmatter:

   ```mdx
   ---
   title: "Título"
   date: "2026-03-15"        # YYYY-MM-DD
   excerpt: "Resumen de una o dos frases."
   tags: ["next", "i18n"]
   draft: true               # opcional: borrador
   ---
   ```

3. Escribe el cuerpo en Markdown/MDX debajo.
4. Los borradores (`draft: true`) se ven en desarrollo pero se ocultan en producción. Quita la línea para publicar.
5. Si el frontmatter es incorrecto, el error indica el archivo y el campo.
