import { SITE_URL, SOFTWARE_PAGE_PATH } from '@/lib/links'

const STATIC_PAGES = [
  { url: SITE_URL, changefreq: 'weekly', priority: '1.0' },
  { url: `${SITE_URL}/solution`, changefreq: 'monthly', priority: '0.9' },
  { url: `${SITE_URL}${SOFTWARE_PAGE_PATH}`, changefreq: 'monthly', priority: '0.9' },
  { url: `${SITE_URL}/blog`, changefreq: 'daily', priority: '0.8' },
  { url: `${SITE_URL}/contact`, changefreq: 'monthly', priority: '0.6' },
  { url: `${SITE_URL}/partenaires`, changefreq: 'monthly', priority: '0.6' },
]

export async function GET() {
  const urls = STATIC_PAGES.map(
    (page) => `
  <url>
    <loc>${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  ).join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=86400' },
  })
}
