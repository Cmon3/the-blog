import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { localePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getPosts } from '@/lib/posts'
import { PERSONAL_PORTFOLIO_ENABLED } from '@/lib/features'
import { pageMetadata } from '@/lib/seo'
import { resolveLocale } from '@/lib/locale'
import Container from '@/components/Container'
import PostCard from '@/components/PostCard'
import ButtonLink from '@/components/ButtonLink'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  if (!PERSONAL_PORTFOLIO_ENABLED) return {}
  const locale = await resolveLocale(params)
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/blog', title: meta.blogTitle, description: meta.blogDescription })
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  if (!PERSONAL_PORTFOLIO_ENABLED) notFound()
  const locale = await resolveLocale(params)
  const dict = getDictionary(locale)
  const posts = await getPosts(locale) // drafts are already hidden in production

  return (
    <Container className="pt-10 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.blog.title}</h1>
      <p className="mt-3 max-w-xl text-muted">{dict.blog.intro}</p>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line p-8 text-center sm:p-12">
          <h2 className="text-lg font-semibold">{dict.blog.emptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-muted">{dict.blog.emptyText}</p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href={localePath(locale, '/projects')}>{dict.blog.emptyCta}</ButtonLink>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} locale={locale} draftLabel={dict.blog.draft} />
          ))}
        </div>
      )}
    </Container>
  )
}
