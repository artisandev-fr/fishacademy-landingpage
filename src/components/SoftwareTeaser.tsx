import Link from 'next/link'
import { ArrowRight, Users, Trophy, Coins, BookOpen } from 'lucide-react'
import { SOFTWARE_PAGE_PATH } from '@/lib/links'

const points = [
  { icon: Users, label: 'Groupes d’amis, associations et clubs' },
  { icon: Trophy, label: 'Saisons, classements et tournois' },
  { icon: Coins, label: 'Caves, recaves et remboursements suivis' },
  { icon: BookOpen, label: 'Trésorerie claire, gratuitement' },
]

/** Encart de la page d'accueil vers la page « logiciel de gestion de club de poker ». */
export default function SoftwareTeaser() {
  return (
    <section className="section-padding bg-dark-900">
      <div className="container-custom">
        <div className="grid items-center gap-10 rounded-2xl border border-dark-700 bg-dark-800/60 p-8 md:p-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Un logiciel de gestion de club de poker, gratuit</h2>
            <p className="mt-4 text-dark-300">
              Vous gérez un club, une association ou simplement la partie mensuelle entre amis ?
              Fish Academy remplace le tableur et le carnet : chaque soirée, chaque recave et chaque
              classement sont enregistrés au même endroit, visibles par tout le groupe.
            </p>
            <Link
              href={SOFTWARE_PAGE_PATH}
              className="mt-6 inline-flex items-center gap-2 font-medium text-primary-400 transition-colors hover:text-primary-300"
            >
              Découvrir le logiciel de gestion de parties de poker
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-3 rounded-xl bg-dark-900/60 p-4 text-sm text-dark-200"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-900/50 text-primary-400">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {point.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
