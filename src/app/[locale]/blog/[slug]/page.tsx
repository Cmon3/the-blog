import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { localePath, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getPostBySlug, getPostSlugs, getPosts } from '@/lib/posts'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'

type Props = { params: Promise<{ locale: string; slug: string }> }

// Unknown slugs are treated as unmatched URLs, which Next answers with our
// localized global-not-found page (a notFound() thrown from a page under the
// dynamic [locale] root layout falls back to a bare client-side shell).
export const dynamicParams = false

export async function generateStaticParams() {
  if (!PERSONAL_PORTFOLIO_ENABLED) return []
  const perLocale = await Promise.all(
    locales.map(async (locale) => (await getPostSlugs(locale)).map((slug) => ({ locale, slug }))),
  )
  return perLocale.flat()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!PERSONAL_PORTFOLIO_ENABLED) return {}
  const locale = await resolveLocale(params)
  const { slug } = await params
  let post
  try {
    post = await getPostBySlug(locale, slug)
  } catch {
    return {} // invalid slug: the page itself will 404
  }
  if (!post) return {}
  // Slugs can differ per language, so hreflang only lists locales that have
  // a published post with this exact slug.
  const existing = (
    await Promise.all(locales.map(async (l) => ((await getPosts(l)).some((p) => p.slug === slug) ? l : null)))
  ).filter((l) => l !== null)
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    alternateLocales: existing,
    type: 'article',
  })
}

export default async function PostPage({ params }: Props) {
  if (!PERSONAL_PORTFOLIO_ENABLED) notFound()
  const locale = await resolveLocale(params)
  const { slug } = await params
  let post
  try {
    post = await getPostBySlug(locale, slug)
  } catch {
    notFound() // assertSlug threw: not a valid slug
  }
  if (!post) notFound()
  const dict = getDictionary(locale)

  return (
    <Container narrow className="pt-8 sm:pt-12">
      <Link
        href={localePath(locale, '/blog')}
        className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover"
      >
        ← {dict.blog.all}
      </Link>
      <article className="mt-4">
        <header>
          <p className="text-sm text-muted">
            {dict.blog.published} <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            {post.draft && <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent">{dict.blog.draft}</span>}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
          <div className="accent-line mt-6 w-16 rounded-full" aria-hidden="true" />
        </header>
        <div className="prose-post mt-8">{post.content}</div>
      </article>
    </Container>
  )
}
