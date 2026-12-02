import { getPostsForRss } from '@/lib/ghost'
import { BLOG_RSS_PATH, SITE_URL, absoluteUrl } from '@/lib/links'

export const dynamic = 'force-dynamic'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = await getPostsForRss(30)
  const lastBuild = posts[0]?.updated_at || posts[0]?.published_at

  const items = posts
    .map((post) => {
      const link = absoluteUrl(`/blog/${post.slug}`)
      const categories = (post.tags || [])
        .map((tag) => `\n      <category>${escapeXml(tag.name)}</category>`)
        .join('')
      const author = post.primary_author?.name || post.authors?.[0]?.name
      const image = post.feature_image
        ? `\n      <media:content url="${escapeXml(post.feature_image)}" medium="image"/>`
        : ''
      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>${
        author ? `\n      <dc:creator>${escapeXml(author)}</dc:creator>` : ''
      }
      <description>${escapeXml(post.excerpt || '')}</description>${categories}${image}
    </item>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Blog Fish Academy</title>
    <link>${SITE_URL}/blog</link>
    <description>Conseils pour organiser vos parties de poker entre amis : cash game, tournois, structures, règles et organisation.</description>
    <language>fr-FR</language>
    <atom:link href="${absoluteUrl(BLOG_RSS_PATH)}" rel="self" type="application/rss+xml"/>${
      lastBuild ? `\n    <lastBuildDate>${new Date(lastBuild).toUTCString()}</lastBuildDate>` : ''
    }${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
