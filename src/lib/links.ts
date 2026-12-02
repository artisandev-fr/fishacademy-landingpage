/**
 * Liens sortants et adresses du site, centralisés ici pour pouvoir les ajuster en un seul endroit
 * (par ex. ajouter un paramètre de redirection à l'inscription).
 */

/** Adresse publique du site, sans `/` final. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fishacademy.fr').replace(
  /\/+$/,
  ''
)

/** Application Fish Academy (espace des communautés, connexion). */
export const APP_URL = 'https://app.fishacademy.fr'

/** Page d'inscription de l'application : cible de tous les CTA « Créer ma communauté ». */
export const APP_REGISTER_URL = `${APP_URL}/register?redirect=/communities/new`

/** Lien contact secondaire. */
export const CONTACT_PATH = '/contact'

/** Page indexable « logiciel de gestion de club de poker ». */
export const SOFTWARE_PAGE_PATH = '/logiciel-gestion-poker'

/** Flux RSS du blog. */
export const BLOG_RSS_PATH = '/blog/rss.xml'

/** Transforme un chemin interne (`/blog/x`) en URL absolue. */
export function absoluteUrl(path: string = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  if (path === '/' || path === '') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
