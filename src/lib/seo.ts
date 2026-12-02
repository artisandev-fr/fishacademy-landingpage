import type { Metadata } from 'next'
import { BLOG_RSS_PATH, SITE_URL, absoluteUrl } from '@/lib/links'

export const SITE_NAME = 'Fish Academy'

/** Image de partage par défaut (1200×630, < 200 Ko). */
export const DEFAULT_OG_IMAGE = {
  url: '/images/og-fishacademy.jpg',
  width: 1200,
  height: 630,
  alt: 'Fish Academy - Parties de poker entre amis',
}

export const LOGO_URL = absoluteUrl('/images/logo-fishacademy.png')

/**
 * Profils officiels de la marque (LinkedIn, YouTube, Instagram...), repris dans le `sameAs`
 * du JSON-LD Organization. Ajouter ici les URL complètes quand les profils existent.
 */
export const SOCIAL_PROFILES: string[] = []

/** Tags Ghost en dessous de ce nombre d'articles : hors sitemap et `noindex,follow`. */
export const MIN_POSTS_FOR_INDEXED_TAG = 3

export const RSS_ALTERNATE = {
  'application/rss+xml': [{ url: BLOG_RSS_PATH, title: 'Blog Fish Academy' }],
}

interface PageMetadataInput {
  /** Titre court (le gabarit « %s | Fish Academy » s'applique). */
  title?: string
  /** Titre complet, sans gabarit (page d'accueil). */
  absoluteTitle?: string
  description: string
  /** Chemin canonique, sans paramètre parasite (`/blog`, `/blog?page=2`). */
  path: string
  image?: { url: string; width?: number; height?: number; alt?: string } | null
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
  /** `noindex` sans `nofollow` (pages minces dont on veut suivre les liens). */
  follow?: boolean
}

/**
 * Métadonnées complètes d'une page : canonical auto-référente, Open Graph et Twitter avec
 * image (Next remplace l'`openGraph` du layout au lieu de le fusionner, d'où la répétition).
 */
export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  follow = true,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle || (title ? `${title} | ${SITE_NAME}` : SITE_NAME)
  const ogImage = image || DEFAULT_OG_IMAGE
  const url = absoluteUrl(path)

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: url,
      types: RSS_ALTERNATE,
    },
    openGraph: {
      type,
      locale: 'fr_FR',
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [ogImage],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(noindex ? { robots: { index: false, follow } } : {}),
  }
}

/** Organisation éditrice, reprise dans les JSON-LD (Organization, publisher). */
export const ORGANIZATION_JSON_LD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: LOGO_URL,
  },
  sameAs: SOCIAL_PROFILES,
}

/** Fil d'Ariane schema.org à partir de couples (nom, chemin). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

/** FAQPage schema.org. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/** Lit `?page=` : entier ≥ 1, sinon 1. */
export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  const page = Number.parseInt(raw || '1', 10)
  return Number.isFinite(page) && page > 0 ? page : 1
}

/** Chemin canonique d'une liste paginée : page 1 sans paramètre, sinon `?page=N`. */
export function paginatedPath(basePath: string, page: number): string {
  return page > 1 ? `${basePath}?page=${page}` : basePath
}
