import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BLOG_PAGE_SIZE, getFeaturedPosts, getPosts } from '@/lib/ghost'
import { absoluteUrl } from '@/lib/links'
import { breadcrumbJsonLd, buildMetadata, paginatedPath, parsePageParam } from '@/lib/seo'
import PostCard from '@/components/PostCard'
import CtaSection from '@/components/CtaSection'
import Pagination from '@/components/Pagination'
import JsonLd from '@/components/JsonLd'

// Rendu à chaque requête : la pagination lit searchParams (?page=), comme les pages tag et
// auteur. Les appels Ghost restent en cache (Redis + fetch next.revalidate) dans lib/ghost.ts.
export const dynamic = 'force-dynamic'

const DESCRIPTION =
  'Conseils pour organiser vos parties de poker entre amis : cash game, tournois maison, structures de blinds, règles et matériel.'

interface Props {
  searchParams: Promise<{ page?: string | string[] }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = parsePageParam((await searchParams).page)
  return buildMetadata({
    title: page > 1 ? `Blog - page ${page}` : 'Blog : organiser ses parties de poker entre amis',
    description: page > 1 ? `${DESCRIPTION} Page ${page}.` : DESCRIPTION,
    path: paginatedPath('/blog', page),
  })
}

export default async function BlogPage({ searchParams }: Props) {
  const page = parsePageParam((await searchParams).page)

  const [featuredPosts, { posts, pagination }] = await Promise.all([
    page === 1 ? getFeaturedPosts(3) : Promise.resolve([]),
    getPosts({ page, limit: BLOG_PAGE_SIZE }),
  ])

  if (page > 1 && (!pagination || page > pagination.pages)) {
    notFound()
  }

  const hasFeatured = featuredPosts.length > 0
  const hasPosts = posts.length > 0
  const hasContent = hasFeatured || hasPosts

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: posts.map((post, index) => ({
              '@type': 'ListItem',
              position: (page - 1) * BLOG_PAGE_SIZE + index + 1,
              url: absoluteUrl(`/blog/${post.slug}`),
              name: post.title,
            })),
          },
          breadcrumbJsonLd([
            { name: 'Accueil', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-dark-900 to-dark-950 py-16 md:py-20">
        <div className="container-custom text-center">
          <h1 className="section-title">Blog Fish Academy{page > 1 ? ` - page ${page}` : ''}</h1>
          <p className="section-subtitle mx-auto max-w-2xl">
            Conseils, stratégies et organisation pour vos parties de poker entre amis.
          </p>
        </div>
      </section>

      {hasContent ? (
        <>
          {/* Featured Posts (page 1 seulement) */}
          {hasFeatured && (
            <section className="section-padding bg-dark-950">
              <div className="container-custom">
                <h2 className="text-2xl font-bold text-dark-50">À la une</h2>
                <p className="mt-2 text-dark-400">Nos articles mis en avant</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {featuredPosts.map((post) => (
                    <PostCard key={post.id} post={post} featured />
                  ))}
                </div>
              </div>
            </section>
          )}

          {hasPosts && (
            <section className="section-padding bg-dark-900">
              <div className="container-custom">
                <h2 className="text-2xl font-bold text-dark-50">
                  {page === 1 ? 'Derniers articles' : 'Tous les articles'}
                </h2>
                {pagination && (
                  <p className="mt-2 text-dark-400">
                    {pagination.total} articles, page {pagination.page} sur {pagination.pages}
                  </p>
                )}
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
                {pagination && <Pagination basePath="/blog" pagination={pagination} />}
              </div>
            </section>
          )}
        </>
      ) : (
        /* Fallback when no content */
        <section className="section-padding bg-dark-950">
          <div className="container-custom text-center">
            <div className="mx-auto max-w-md rounded-2xl bg-dark-800 p-8">
              <p className="text-6xl">📝</p>
              <h2 className="mt-4 text-xl font-semibold text-dark-100">Aucun article disponible</h2>
              <p className="mt-2 text-dark-400">
                Les articles arrivent bientôt. En attendant, découvrez notre solution !
              </p>
              <Link href="/solution" className="btn-primary mt-6 inline-flex">
                Découvrir Fish Academy
              </Link>
            </div>
          </div>
        </section>
      )}

      <CtaSection
        location="blog_list"
        title="Vous organisez des parties entre amis ?"
        description="Fish Academy suit les caves, les recaves, les tournois et le classement de votre groupe. Gratuit, prêt en quelques minutes."
      />
    </>
  )
}
