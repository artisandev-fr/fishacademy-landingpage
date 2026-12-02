/**
 * Retouches du HTML des articles Ghost à l'affichage (Ghost n'est pas modifié).
 */

/** Hôtes considérés comme internes : le Ghost headless et le site public. */
const GHOST_HOSTS = new Set(['blog.fishacademy.fr'])
const SITE_HOSTS = new Set(['fishacademy.fr', 'www.fishacademy.fr'])

/** Chemins du Ghost qui ne sont pas des articles (fichiers, admin, membres...). */
const GHOST_RESERVED =
  /^\/(content|ghost|assets|members|p|public|email|r|webmentions|sitemap[^/]*\.xml)(\/|$)/

function decodeAmp(value: string): string {
  return value.replace(/&amp;/g, '&')
}

function encodeAmp(value: string): string {
  return value.replace(/&/g, '&amp;')
}

/** Retire le paramètre `ref` (ajouté par Ghost) d'une chaîne de requête `?a=1&ref=x`. */
function stripRef(search: string): string {
  const params = new URLSearchParams(search)
  params.delete('ref')
  const rest = params.toString()
  return rest ? `?${rest}` : ''
}

/** Chemin Ghost (`/slug/`, `/tag/x/`, `/author/x/`) vers la route correspondante du site. */
function mapGhostPath(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '')
  if (path === '') return '/blog'
  if (GHOST_RESERVED.test(path)) return null
  if (path === '/rss') return '/blog/rss.xml'
  const segments = path.split('/').filter(Boolean)
  if (segments.length === 1) return `/blog/${segments[0]}`
  if (segments.length === 2 && segments[0] === 'tag') return `/blog/tag/${segments[1]}`
  if (segments.length === 2 && segments[0] === 'author') return `/blog/author/${segments[1]}`
  return null
}

/**
 * Réécrit un lien interne :
 * - `https://blog.fishacademy.fr/<slug>/` (http ou https, `/` final ou non) → `/blog/<slug>`
 * - `https://fishacademy.fr/...` → chemin relatif
 * - retire `?ref=...` de ces liens.
 * Les liens externes sont rendus tels quels.
 */
export function rewriteHref(href: string): string {
  const raw = decodeAmp(href.trim())
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return href
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return href

  const host = url.hostname.toLowerCase()
  let path: string | null = null
  if (GHOST_HOSTS.has(host)) {
    path = mapGhostPath(url.pathname)
    if (path === null) return href
  } else if (SITE_HOSTS.has(host)) {
    path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/'
  } else {
    return href
  }

  return encodeAmp(`${path}${stripRef(url.search)}${url.hash}`)
}

/** Applique `rewriteHref` à tous les attributs `href` du HTML d'un article. */
export function rewriteInternalLinks(html: string): string {
  return html.replace(
    /(<a\b[^>]*?\shref=)(["'])(.*?)\2/gi,
    (_match, prefix: string, quote: string, href: string) =>
      `${prefix}${quote}${rewriteHref(href)}${quote}`
  )
}

/** Au-delà de ce volume de texte (~1 400 mots), un CTA est inséré dans le corps de l'article. */
const LONG_ARTICLE_CHARS = 9000

/**
 * Coupe un article long juste avant le premier `<h2>` situé après le premier tiers du HTML,
 * pour y glisser un CTA. Renvoie `null` si l'article est court ou n'a pas d'intertitre adapté.
 */
export function splitForInlineCta(html: string): [string, string] | null {
  const textLength = html.replace(/<[^>]+>/g, '').length
  if (textLength < LONG_ARTICLE_CHARS) return null

  const third = Math.floor(html.length / 3)
  const heading = /<h2[\s>]/gi
  let match: RegExpExecArray | null
  while ((match = heading.exec(html)) !== null) {
    if (match.index < third) continue
    // Ne pas couper au-delà des deux tiers : le CTA de fin suffit alors.
    if (match.index > (html.length * 2) / 3) return null
    const before = html.slice(0, match.index)
    // Couper seulement au premier niveau, jamais à l'intérieur d'une carte ou d'un bloc.
    if (isTopLevel(before)) return [before, html.slice(match.index)]
  }
  return null
}

const CONTAINER_TAGS = [
  'div',
  'section',
  'figure',
  'blockquote',
  'details',
  'aside',
  'table',
  'ul',
  'ol',
]

function isTopLevel(prefix: string): boolean {
  return CONTAINER_TAGS.every((tag) => {
    const opened = prefix.match(new RegExp(`<${tag}[\\s>]`, 'gi'))?.length || 0
    const closed = prefix.match(new RegExp(`</${tag}>`, 'gi'))?.length || 0
    return opened === closed
  })
}
