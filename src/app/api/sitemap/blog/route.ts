import { getAllPostsForSitemap, getAllTagsWithCount, getAllAuthorsWithCount } from '@/lib/ghost'
import { SITE_URL } from '@/lib/links'
import { MIN_POSTS_FOR_INDEXED_TAG } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [posts, tags, authors] = await Promise.all([
    getAllPostsForSitemap(),
    getAllTagsWithCount(),
    getAllAuthorsWithCount(),
  ])

  const postUrls = posts
    .map(
      ({ slug, updatedAt }) => `
  <url>
    <loc>${SITE_URL}/blog/${slug}</loc>
    <lastmod>${new Date(updatedAt).toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
    )
    .join('')

  // Les tags minces sont en noindex : ils n'ont rien à faire dans le sitemap.
  const tagUrls = tags
    .filter(({ posts }) => posts >= MIN_POSTS_FOR_INDEXED_TAG)
    .map(
      ({ slug }) => `
  <url>
    <loc>${SITE_URL}/blog/tag/${slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`
    )
    .join('')

  const authorUrls = authors
    .filter(({ posts }) => posts > 0)
    .map(
      ({ slug }) => `
  <url>
    <loc>${SITE_URL}/blog/author/${slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>`
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${postUrls}${tagUrls}${authorUrls}
</urlset>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' },
  })
}
