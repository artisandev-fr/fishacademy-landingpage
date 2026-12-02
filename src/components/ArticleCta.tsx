import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AppLink from '@/components/AppLink'
import { SOFTWARE_PAGE_PATH } from '@/lib/links'

interface ArticleCtaProps {
  /** `article_inline` (dans le corps) ou `article_end` (fin d'article). */
  location: 'article_inline' | 'article_end'
}

/** Encart d'inscription glissé dans les articles du blog. */
export default function ArticleCta({ location }: ArticleCtaProps) {
  const compact = location === 'article_inline'

  return (
    <aside
      className={`not-prose rounded-2xl border border-primary-500/30 bg-gradient-to-br from-primary-900/40 to-dark-800 ${
        compact ? 'my-10 p-6' : 'mt-12 p-8'
      }`}
      aria-label="Organiser vos parties avec Fish Academy"
    >
      <p className={`font-bold text-dark-50 ${compact ? 'text-lg' : 'text-2xl'}`}>
        {compact
          ? 'Vous organisez des parties entre amis ?'
          : 'Organisez votre prochaine partie avec Fish Academy'}
      </p>
      <p className="mt-3 text-dark-300">
        {compact
          ? 'Fish Academy enregistre les caves, les recaves et le classement de la soirée à votre place. Gratuit.'
          : 'Invitez vos joueurs, planifiez les sessions, suivez caves, recaves et tournois, et retrouvez le classement de la saison sans tableur. Gratuit pour votre groupe.'}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <AppLink location={location} className="btn-primary group">
          Créer ma communauté gratuitement
          <ArrowRight
            className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </AppLink>
        {!compact && (
          <Link
            href={SOFTWARE_PAGE_PATH}
            className="text-sm font-medium text-primary-400 transition-colors hover:text-primary-300"
          >
            Voir comment fonctionne l&apos;outil
          </Link>
        )}
      </div>
    </aside>
  )
}
