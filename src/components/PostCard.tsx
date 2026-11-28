import Link from 'next/link'
import { localePath, type Locale } from '@/i18n/config'
import type { PostMeta } from '@/lib/posts'
import { formatDate } from '@/lib/format'

export default function PostCard({ post, locale, draftLabel }: { post: PostMeta; locale: Locale; draftLabel: string }) {
  return (
    <article className="relative rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent">
      <time dateTime={post.date} className="text-xs text-muted">
        {formatDate(post.date, locale)}
      </time>
      {post.draft && (
        <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent">{draftLabel}</span>
      )}
      <h3 className="mt-1 text-lg font-semibold tracking-tight">
        <Link href={localePath(locale, `/blog/${post.slug}`)} className="after:absolute after:inset-0 after:rounded-2xl">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
    </article>
  )
}
