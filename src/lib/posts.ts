import 'server-only'
import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { compileMDX } from 'next-mdx-remote/rsc'
import type { Locale } from '@/i18n/config'

/** Carpeta raíz de los posts: content/posts/<locale>/<slug>.mdx */
const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

export type PostMeta = {
  slug: string
  title: string
  /** YYYY-MM-DD */
  date: string
  excerpt: string
  tags: string[]
  draft: boolean
}

/**
 * Seguridad: el slug llega de la URL. Solo letras minúsculas, números y
 * guiones, para que nadie pueda pedir "../../etc/passwd".
 */
const SLUG_RE = /^[a-z0-9-]+$/

function assertSlug(slug: string): void {
  if (!SLUG_RE.test(slug)) throw new Error(`Slug de post no válido: "${slug}"`)
}

function isDev(): boolean {
  return process.env.NODE_ENV !== 'production'
}

/** Valida el frontmatter y nombra el archivo en el error si algo falta. */
function parseMeta(slug: string, file: string, data: Record<string, unknown>): PostMeta {
  const fail = (msg: string): never => {
    throw new Error(`Frontmatter inválido en ${file}: ${msg}`)
  }
  if (typeof data.title !== 'string' || !data.title) fail('falta "title" (texto)')
  // gray-matter (js-yaml) convierte 2026-01-01 en Date; lo normalizamos a texto.
  const rawDate = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date
  if (typeof rawDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    fail('"date" debe tener formato YYYY-MM-DD')
  }
  if (typeof data.excerpt !== 'string' || !data.excerpt) fail('falta "excerpt" (texto)')
  if (!Array.isArray(data.tags) || !data.tags.every((t) => typeof t === 'string')) {
    fail('"tags" debe ser una lista de textos')
  }
  return {
    slug,
    title: data.title as string,
    date: rawDate as string,
    excerpt: data.excerpt as string,
    tags: data.tags as string[],
    draft: data.draft === true,
  }
}

async function readPostFile(locale: Locale, slug: string) {
  assertSlug(slug)
  const file = path.join(POSTS_DIR, locale, `${slug}.mdx`)
  let raw: string
  try {
    raw = await fs.readFile(file, 'utf8')
  } catch {
    return null // no existe → el llamador decide (p. ej. notFound())
  }
  const { data, content } = matter(raw)
  return { meta: parseMeta(slug, file, data), content }
}

/** Slugs publicados (para generateStaticParams). En producción excluye borradores. */
export async function getPostSlugs(locale: Locale): Promise<string[]> {
  return (await getPosts(locale)).map((p) => p.slug)
}

/** Posts del idioma, del más nuevo al más antiguo. */
export async function getPosts(locale: Locale): Promise<PostMeta[]> {
  let files: string[]
  try {
    files = await fs.readdir(path.join(POSTS_DIR, locale))
  } catch {
    return [] // aún no hay carpeta para este idioma
  }
  const posts = await Promise.all(
    files
      .filter((f) => f.endsWith('.mdx'))
      .map(async (f) => (await readPostFile(locale, f.replace(/\.mdx$/, '')))?.meta),
  )
  return posts
    .filter((p): p is PostMeta => !!p && (isDev() || !p.draft))
    .sort((a, b) => b.date.localeCompare(a.date))
}

/** Un post con su MDX ya compilado a React (`content`), o null si no existe. */
export async function getPostBySlug(locale: Locale, slug: string) {
  const post = await readPostFile(locale, slug)
  if (!post || (!isDev() && post.meta.draft)) return null
  // compileMDX (next-mdx-remote v5, entrada /rsc) corre en el servidor
  // y devuelve { content: ReactElement, frontmatter }.
  const { content } = await compileMDX({ source: post.content })
  return { ...post.meta, content }
}
