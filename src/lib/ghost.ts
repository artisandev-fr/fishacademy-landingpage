import type {
  GhostPost,
  GhostPostsResponse,
  GhostSettings,
  GhostTag,
  GhostAuthor,
  GhostPagination,
} from '@/types/ghost'
import { withCache } from '@/lib/redis'

const GHOST_URL = process.env.GHOST_CONTENT_API_URL || 'https://blog.fishacademy.fr'
const GHOST_KEY = process.env.GHOST_CONTENT_API_KEY || ''

interface FetchOptions {
  limit?: number | string
  page?: number
  filter?: string
  include?: string
  fields?: string
  order?: string
  formats?: string
}

async function ghostFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
  revalidate: number = 300
): Promise<T> {
  const params = new URLSearchParams({
    key: GHOST_KEY,
    ...(options.limit && { limit: String(options.limit) }),
    ...(options.page && { page: String(options.page) }),
    ...(options.filter && { filter: options.filter }),
    ...(options.include && { include: options.include }),
    ...(options.fields && { fields: options.fields }),
    ...(options.order && { order: options.order }),
    ...(options.formats && { formats: options.formats }),
  })

  const url = `${GHOST_URL}/ghost/api/content/${endpoint}?${params.toString()}`

  try {
    const response = await fetch(url, {
      next: { revalidate },
    })

    if (!response.ok) {
      throw new Error(`Ghost API error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  } catch (error) {
    console.error('Ghost fetch error:', error)
    throw error
  }
}

/** Plafond de `limit` de la Content API (Ghost 6 ignore `limit=all` au-delà de 100). */
const GHOST_MAX_LIMIT = 100

/** Taille de page des listes du blog (/blog, tags, auteurs). */
export const BLOG_PAGE_SIZE = 12

/**
 * Récupère toutes les ressources d'un endpoint en suivant `meta.pagination` page par page.
 */
async function ghostFetchAll<T>(
  endpoint: string,
  key: 'posts' | 'tags' | 'authors',
  options: Omit<FetchOptions, 'limit' | 'page'> = {}
): Promise<T[]> {
  const items: T[] = []
  let page: number | null = 1
  // Garde-fou : 50 pages de 100 éléments.
  for (let i = 0; page && i < 50; i++) {
    const data: Record<string, unknown> & { meta?: { pagination?: GhostPagination } } =
      await ghostFetch(endpoint, { ...options, limit: GHOST_MAX_LIMIT, page })
    items.push(...((data[key] as T[] | undefined) || []))
    page = data.meta?.pagination?.next ?? null
  }
  return items
}

/**
 * Get featured posts (posts with featured flag)
 */
export async function getFeaturedPosts(limit: number = 3): Promise<GhostPost[]> {
  return withCache(`ghost:featured:${limit}`, 86400, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit,
        filter: 'featured:true',
        include: 'tags,authors',
        fields:
          'id,uuid,title,slug,excerpt,feature_image,featured,published_at,url,reading_time,primary_tag',
        order: 'published_at desc',
      })
      return data.posts || []
    } catch (error) {
      console.error('Error fetching featured posts:', error)
      return []
    }
  })
}

/**
 * Get latest published posts
 */
export async function getLatestPosts(limit: number = 10): Promise<GhostPost[]> {
  return withCache(`ghost:latest:${limit}`, 86400, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit,
        include: 'tags,authors',
        fields:
          'id,uuid,title,slug,excerpt,feature_image,featured,published_at,url,reading_time,primary_tag',
        order: 'published_at desc',
      })
      return data.posts || []
    } catch (error) {
      console.error('Error fetching latest posts:', error)
      return []
    }
  })
}

/**
 * Get posts with custom options
 */
export async function getPosts(options: {
  limit?: number
  page?: number
  filter?: string
}): Promise<{ posts: GhostPost[]; pagination: GhostPostsResponse['meta']['pagination'] | null }> {
  const page = options.page || 1
  const limit = options.limit || 10
  const filter = options.filter || ''
  return withCache(`ghost:posts:${page}:${limit}:${filter}`, 86400, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit,
        page,
        filter: options.filter,
        include: 'tags,authors',
        fields:
          'id,uuid,title,slug,excerpt,feature_image,featured,published_at,url,reading_time,primary_tag',
        order: 'published_at desc',
      })
      return {
        posts: data.posts || [],
        pagination: data.meta?.pagination || null,
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
      return { posts: [], pagination: null }
    }
  })
}

/**
 * Get a single post by slug (with full HTML content)
 */
export async function getPostBySlug(slug: string): Promise<GhostPost | null> {
  return withCache(`ghost:post:${slug}`, 86400, async () => {
    try {
      const data = await ghostFetch<{ posts: GhostPost[] }>('posts/slug/' + slug + '/', {
        include: 'tags,authors',
        formats: 'html',
      })
      return data.posts?.[0] || null
    } catch (error) {
      console.error('Error fetching post by slug:', error)
      return null
    }
  })
}

/**
 * Get all post slugs for generateStaticParams
 */
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  return withCache('ghost:slugs:posts:all', 86400, async () => {
    try {
      const posts = await ghostFetchAll<GhostPost>('posts/', 'posts', { fields: 'slug' })
      return posts.map((p) => ({ slug: p.slug }))
    } catch (error) {
      console.error('Error fetching post slugs:', error)
      return []
    }
  })
}

/**
 * Get all tag slugs for generateStaticParams
 */
export async function getAllTagSlugs(): Promise<{ slug: string }[]> {
  const tags = await getAllTagsWithCount()
  return tags.map(({ slug }) => ({ slug }))
}

/**
 * Tous les tags publics avec leur nombre d'articles publiés (sitemap, noindex des tags minces).
 */
export async function getAllTagsWithCount(): Promise<{ slug: string; posts: number }[]> {
  return withCache('ghost:tags:counts', 86400, async () => {
    try {
      // Pas de `fields` ici : Ghost retire `count` dès que les champs sont restreints.
      const tags = await ghostFetchAll<GhostTag>('tags/', 'tags', {
        include: 'count.posts',
        filter: 'visibility:public',
      })
      return tags.map((t) => ({ slug: t.slug, posts: t.count?.posts ?? 0 }))
    } catch (error) {
      console.error('Error fetching tags:', error)
      return []
    }
  })
}

/**
 * Get all author slugs for generateStaticParams
 */
export async function getAllAuthorSlugs(): Promise<{ slug: string }[]> {
  const authors = await getAllAuthorsWithCount()
  return authors.map(({ slug }) => ({ slug }))
}

/** Tous les auteurs avec leur nombre d'articles publiés. */
export async function getAllAuthorsWithCount(): Promise<{ slug: string; posts: number }[]> {
  return withCache('ghost:authors:counts', 86400, async () => {
    try {
      // Pas de `fields` ici : Ghost retire `count` dès que les champs sont restreints.
      const authors = await ghostFetchAll<GhostAuthor>('authors/', 'authors', {
        include: 'count.posts',
      })
      return authors.map((a) => ({ slug: a.slug, posts: a.count?.posts ?? 0 }))
    } catch (error) {
      console.error('Error fetching authors:', error)
      return []
    }
  })
}

/**
 * Get a single tag by slug
 */
export async function getTag(slug: string): Promise<GhostTag | null> {
  return withCache(`ghost:tag:${slug}`, 86400, async () => {
    try {
      const data = await ghostFetch<{ tags: GhostTag[] }>('tags/slug/' + slug + '/', {
        include: 'count.posts',
      })
      return data.tags?.[0] || null
    } catch (error) {
      console.error('Error fetching tag by slug:', error)
      return null
    }
  })
}

/**
 * Get a single author by slug
 */
export async function getAuthor(slug: string): Promise<GhostAuthor | null> {
  return withCache(`ghost:author:${slug}`, 86400, async () => {
    try {
      const data = await ghostFetch<{ authors: GhostAuthor[] }>('authors/slug/' + slug + '/', {
        include: 'count.posts',
      })
      return data.authors?.[0] || null
    } catch (error) {
      console.error('Error fetching author by slug:', error)
      return null
    }
  })
}

/**
 * Get posts filtered by tag
 */
export async function getPostsByTag(
  tagSlug: string,
  options: { page?: number; limit?: number } = {}
): Promise<{ posts: GhostPost[]; pagination: GhostPagination | null }> {
  const page = options.page || 1
  const limit = options.limit || 10
  return withCache(`ghost:posts:tag:${tagSlug}:${page}:${limit}`, 86400, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit,
        page,
        filter: `tag:${tagSlug}`,
        include: 'tags,authors',
        fields:
          'id,uuid,title,slug,excerpt,feature_image,featured,published_at,url,reading_time,primary_tag',
        order: 'published_at desc',
      })
      return {
        posts: data.posts || [],
        pagination: data.meta?.pagination || null,
      }
    } catch (error) {
      console.error('Error fetching posts by tag:', error)
      return { posts: [], pagination: null }
    }
  })
}

/**
 * Get posts filtered by author
 */
export async function getPostsByAuthor(
  authorSlug: string,
  options: { page?: number; limit?: number } = {}
): Promise<{ posts: GhostPost[]; pagination: GhostPagination | null }> {
  const page = options.page || 1
  const limit = options.limit || 10
  return withCache(`ghost:posts:author:${authorSlug}:${page}:${limit}`, 86400, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit,
        page,
        filter: `author:${authorSlug}`,
        include: 'tags,authors',
        fields:
          'id,uuid,title,slug,excerpt,feature_image,featured,published_at,url,reading_time,primary_tag',
        order: 'published_at desc',
      })
      return {
        posts: data.posts || [],
        pagination: data.meta?.pagination || null,
      }
    } catch (error) {
      console.error('Error fetching posts by author:', error)
      return { posts: [], pagination: null }
    }
  })
}

/**
 * Get all posts with slug + last-modified date for sitemap generation
 */
export async function getAllPostsForSitemap(): Promise<{ slug: string; updatedAt: string }[]> {
  return withCache('ghost:sitemap:posts:all', 86400, async () => {
    try {
      const posts = await ghostFetchAll<GhostPost>('posts/', 'posts', {
        fields: 'slug,updated_at,published_at',
        order: 'published_at desc',
      })
      return posts.map((p) => ({
        slug: p.slug,
        updatedAt: p.updated_at || p.published_at,
      }))
    } catch (error) {
      console.error('Error fetching posts for sitemap:', error)
      return []
    }
  })
}

/**
 * Derniers articles pour le flux RSS (extrait, tags, image, auteur).
 */
export async function getPostsForRss(limit: number = 30): Promise<GhostPost[]> {
  return withCache(`ghost:rss:${limit}`, 3600, async () => {
    try {
      const data = await ghostFetch<GhostPostsResponse>('posts/', {
        limit: Math.min(limit, GHOST_MAX_LIMIT),
        include: 'tags,authors',
        fields: 'id,uuid,title,slug,excerpt,feature_image,published_at,updated_at,url',
        order: 'published_at desc',
      })
      return data.posts || []
    } catch (error) {
      console.error('Error fetching posts for RSS:', error)
      return []
    }
  })
}

/**
 * Get Ghost site settings
 */
export async function getSettings(): Promise<GhostSettings | null> {
  try {
    const data = await ghostFetch<{ settings: GhostSettings }>('settings/')
    return data.settings || null
  } catch (error) {
    console.error('Error fetching settings:', error)
    return null
  }
}

/**
 * Format date for display
 */
export function formatPostDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Calculate reading time display
 */
export function formatReadingTime(minutes?: number): string {
  if (!minutes) return ''
  return `${minutes} min de lecture`
}
