import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { GhostPagination } from '@/types/ghost'
import { paginatedPath } from '@/lib/seo'

interface PaginationProps {
  basePath: string
  pagination: GhostPagination
}

/** Pagination `?page=N` : précédent, numéros de page, suivant (page 1 sans paramètre). */
export default function Pagination({ basePath, pagination }: PaginationProps) {
  if (pagination.pages <= 1) return null
  const pages = Array.from({ length: pagination.pages }, (_, i) => i + 1)

  return (
    <nav
      className="mt-12 flex flex-wrap items-center justify-center gap-3"
      aria-label="Pagination des articles"
    >
      {pagination.prev && (
        <Link
          href={paginatedPath(basePath, pagination.prev)}
          rel="prev"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 transition-colors hover:text-primary-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Articles précédents
        </Link>
      )}
      <ul className="flex flex-wrap items-center gap-1">
        {pages.map((page) => (
          <li key={page}>
            {page === pagination.page ? (
              <span
                aria-current="page"
                className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-primary-500 px-3 text-sm font-medium text-white"
              >
                {page}
              </span>
            ) : (
              <Link
                href={paginatedPath(basePath, page)}
                className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm text-dark-300 transition-colors hover:bg-dark-800 hover:text-dark-50"
              >
                {page}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {pagination.next && (
        <Link
          href={paginatedPath(basePath, pagination.next)}
          rel="next"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 transition-colors hover:text-primary-300"
        >
          Articles suivants
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  )
}
