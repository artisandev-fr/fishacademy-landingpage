import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { BLOG_PAGE_SIZE, getTag, getPostsByTag } from '@/lib/ghost'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import JsonLd from '@/components/JsonLd'
import {
  MIN_POSTS_FOR_INDEXED_TAG,
  breadcrumbJsonLd,
  buildMetadata,
  paginatedPath,
  parsePageParam,
} from '@/lib/seo'

// Rendu à chaque requête : la pagination lit searchParams (?page=), incompatible avec une page
// statique/ISR (Next lève DYNAMIC_SERVER_USAGE et répond 500). Les appels Ghost restent
// mis en cache par fetch (next.revalidate) dans lib/ghost.ts.
export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page?: string | string[] }>
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const tag = await getTag(slug)

  if (!tag) {
    return { title: 'Tag introuvable' }
  }

  const page = parsePageParam((await searchParams).page)
  const title = tag.meta_title || `Articles : ${tag.name}`
  const postCount = tag.count?.posts ?? 0

  return buildMetadata({
    title: page > 1 ? `${title} - page ${page}` : title,
    description: tag.meta_description || tag.description || `Tous les articles sur ${tag.name}`,
    path: paginatedPath(`/blog/tag/${tag.slug}`, page),
    image: tag.feature_image ? { url: tag.feature_image, alt: tag.name } : undefined,
    // Tag mince (moins de 3 articles) : pas d'indexation, mais les liens restent suivis.
    noindex: postCount < MIN_POSTS_FOR_INDEXED_TAG,
    follow: true,
  })
}

export default async function TagPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { page: pageParam } = await searchParams
  const page = parsePageParam(pageParam)

  const [tag, { posts, pagination }] = await Promise.all([
    getTag(slug),
    getPostsByTag(slug, { page, limit: BLOG_PAGE_SIZE }),
  ])

  if (!tag || (page > 1 && (!pagination || page > pagination.pages))) {
    notFound()
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: tag.name, path: `/blog/tag/${tag.slug}` },
        ])}
      />
      {/* Header */}
      <section className="bg-gradient-to-b from-dark-900 to-dark-950 py-16 md:py-20">
        <div className="container-custom">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm text-dark-400 hover:text-dark-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour au blog
          </Link>
          <div className="inline-block rounded-full bg-primary-500/10 px-4 py-1.5 text-sm font-medium text-primary-400 ring-1 ring-primary-500/20 mb-4">
            Tag
          </div>
          <h1 className="section-title">{tag.name}</h1>
          {tag.description && (
            <p className="section-subtitle mx-auto max-w-2xl">{tag.description}</p>
          )}
          {pagination && (
            <p className="mt-4 text-sm text-dark-400">
              {pagination.total} article{pagination.total !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </section>

      {/* Posts */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom">
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-dark-400">Aucun article dans ce tag.</p>
            </div>
          )}

          {pagination && <Pagination basePath={`/blog/tag/${slug}`} pagination={pagination} />}
        </div>
      </section>
    </>
  )
}
