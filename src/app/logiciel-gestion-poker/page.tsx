import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle,
  Coins,
  Trophy,
  Users,
  BarChart3,
  BookOpen,
  Gift,
} from 'lucide-react'
import AppLink from '@/components/AppLink'
import CtaSection from '@/components/CtaSection'
import FaqAccordion from '@/components/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import { APP_URL, CONTACT_PATH, SOFTWARE_PAGE_PATH, absoluteUrl } from '@/lib/links'
import {
  DEFAULT_OG_IMAGE,
  ORGANIZATION_JSON_LD,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from '@/lib/seo'

const TITLE = 'Logiciel de gestion de club de poker gratuit'
const DESCRIPTION =
  'Fish Academy, l’application gratuite pour gérer vos parties de poker entre amis, votre club ou votre association : saisons, classements, cash game, caves et recaves, tournois et trésorerie.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: SOFTWARE_PAGE_PATH,
})

const features = [
  {
    icon: Users,
    title: 'Une communauté pour votre groupe',
    text: 'Créez l’espace de votre groupe, invitez les joueurs par e-mail et attribuez les rôles : membre, admin pour organiser les sessions, trésorier pour tenir les comptes. Chacun retrouve au même endroit les prochaines parties, les résultats et le mur de discussion du groupe.',
  },
  {
    icon: CalendarDays,
    title: 'Des sessions planifiées, sans relances',
    text: 'Fixez la date, le lieu et le format (cash game ou tournoi). Les joueurs s’inscrivent eux-mêmes depuis leur téléphone : vous savez qui vient sans fil de messages interminable.',
  },
  {
    icon: Coins,
    title: 'Cash game : caves, recaves et remboursements',
    text: 'Pendant la partie, chaque cave et chaque recave est enregistrée en deux clics, avec un plafond de cave si vous en fixez un. En fin de soirée, le cashout de chacun est saisi et l’application calcule le résultat de chaque joueur. Les soldes se reportent d’une session à l’autre et se règlent quand le groupe le décide.',
  },
  {
    icon: Trophy,
    title: 'Tournois et prizepool',
    text: 'Buy-in identique pour tous, rebuys autorisés ou non, relevé des tapis en cours de partie pour suivre le classement live. À la fin, le classement final est établi et la répartition du prizepool est enregistrée pour chaque joueur.',
  },
  {
    icon: BarChart3,
    title: 'Saisons et classements',
    text: 'Découpez l’année en saisons. Chaque saison a son classement : sessions jouées, caves cumulées, résultat net. À la clôture, les statistiques sont figées et une nouvelle saison repart de zéro, idéal pour une ligue maison ou un championnat de club.',
  },
  {
    icon: BookOpen,
    title: 'Une trésorerie transparente',
    text: 'Toutes les opérations du groupe passent par un journal que personne ne peut réécrire : une erreur se corrige par une contre-écriture visible de tous. Le trésorier voit les soldes de chacun, la somme des soldes reste toujours à zéro et plus personne ne se demande où en sont les comptes.',
  },
  {
    icon: Gift,
    title: 'Gratuit',
    text: 'Fish Academy est gratuit pour votre groupe : pas d’abonnement, pas de limite de joueurs, pas de carte bancaire à renseigner pour créer votre communauté.',
  },
]

const audiences = [
  {
    title: 'Les groupes d’amis',
    text: 'La partie du vendredi soir chez l’un ou chez l’autre, cinq à dix joueurs, un organisateur qui en a assez de tenir les comptes sur un coin de nappe. Fish Academy lui retire la logistique et garde l’historique des soirées.',
  },
  {
    title: 'Les associations et les clubs',
    text: 'Plusieurs tables, des dizaines de membres, un bureau qui change chaque année. Les rôles d’admin et de trésorier répartissent le travail, et l’historique reste dans l’outil quand l’organisateur passe la main.',
  },
  {
    title: 'Les ligues maison',
    text: 'Un championnat sur l’année avec des manches mensuelles : les saisons, le classement cumulé et les résultats de chaque manche sont exactement ce qu’il faut pour animer la compétition.',
  },
]

const comparison = [
  {
    criterion: 'Prix',
    fish: 'Gratuit',
    excel: 'Gratuit ou inclus dans votre suite bureautique',
    english: 'Souvent un abonnement pour les fonctions avancées',
  },
  {
    criterion: 'Langue',
    fish: 'Français',
    excel: 'Français',
    english: 'Anglais',
  },
  {
    criterion: 'Saisie pendant la partie',
    fish: 'Depuis le téléphone, en deux clics',
    excel: 'Sur l’ordinateur de l’organisateur',
    english: 'Depuis le téléphone',
  },
  {
    criterion: 'Vue partagée par tout le groupe',
    fish: 'Oui, chacun voit son solde et le classement',
    excel: 'Fichier à envoyer ou à partager',
    english: 'Variable selon l’application',
  },
  {
    criterion: 'Historique non modifiable',
    fish: 'Oui, corrections par contre-écriture',
    excel: 'Non, une cellule s’écrase facilement',
    english: 'Variable',
  },
  {
    criterion: 'Saisons et classements',
    fish: 'Inclus',
    excel: 'À construire soi-même',
    english: 'Souvent inclus',
  },
]

const guides = [
  {
    href: '/blog/organiser-tournoi-poker-maison',
    label: 'Organiser un tournoi de poker à la maison',
    text: 'Le déroulé complet d’un tournoi entre amis, de l’invitation à la remise des lots.',
  },
  {
    href: '/blog/cash-game-poker-maison',
    label: 'Organiser un cash game entre amis',
    text: 'Valeur des jetons, caves, recaves et fin de partie : les règles à fixer avant de distribuer.',
  },
  {
    href: '/blog/structures-blinds-tournoi-poker-maison',
    label: 'Structures de blinds pour un tournoi maison',
    text: 'Des structures prêtes à l’emploi selon la durée de la soirée et le nombre de joueurs.',
  },
  {
    href: '/blog/poker-entre-amis-loi-france',
    label: 'Poker entre amis : ce que dit la loi en France',
    text: 'Le cadre des parties privées, pour jouer sereinement.',
  },
  {
    href: '/blog/meilleures-applications-gerer-parties-poker',
    label: 'Les meilleures applications pour gérer ses parties de poker',
    text: 'Notre comparatif des outils existants, Fish Academy compris.',
  },
]

const faqItems = [
  {
    question: 'Fish Academy est-il vraiment gratuit ?',
    answer:
      'Oui. La création de la communauté, l’invitation des joueurs, les sessions, les classements et la trésorerie sont gratuits, sans limite de joueurs.',
  },
  {
    question: 'Faut-il installer une application ?',
    answer:
      'Non. Fish Academy s’utilise depuis le navigateur, sur téléphone comme sur ordinateur. Il suffit de créer un compte puis d’inviter vos joueurs par e-mail.',
  },
  {
    question: 'Peut-on gérer à la fois des cash games et des tournois ?',
    answer:
      'Oui. Chaque session est soit un cash game (caves et recaves libres jusqu’au plafond choisi), soit un tournoi (buy-in fixe, rebuys si vous les autorisez). Les deux alimentent le classement de la saison.',
  },
  {
    question: 'Fish Academy convient-il à une association ou à un club ?',
    answer:
      'Oui. Les rôles d’admin et de trésorier permettent de répartir l’organisation entre plusieurs membres du bureau, et l’historique complet reste disponible quand l’équipe change.',
  },
  {
    question: 'Fish Academy encaisse-t-il de l’argent ?',
    answer:
      'Non. Fish Academy est un outil d’organisation : il enregistre les caves, les recaves, les résultats et les soldes que le groupe déclare, mais ne détient ni ne transfère aucun fonds et ne prend aucune commission.',
  },
  {
    question: 'Mes joueurs doivent-ils créer un compte ?',
    answer:
      'Oui, chaque joueur reçoit une invitation par e-mail et crée son compte en une minute. Il peut ensuite s’inscrire aux sessions et consulter son historique et le classement.',
  },
]

export default function SoftwarePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Fish Academy',
            url: absoluteUrl(SOFTWARE_PAGE_PATH),
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'Web',
            inLanguage: 'fr-FR',
            description: DESCRIPTION,
            image: absoluteUrl(DEFAULT_OG_IMAGE.url),
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
            publisher: ORGANIZATION_JSON_LD,
            installUrl: APP_URL,
          },
          faqJsonLd(faqItems),
          breadcrumbJsonLd([
            { name: 'Accueil', path: '/' },
            { name: TITLE, path: SOFTWARE_PAGE_PATH },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-dark-900 to-dark-950 py-16 md:py-24">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 text-sm font-medium text-primary-300 ring-1 ring-primary-500/30">
                <CheckCircle className="h-4 w-4" aria-hidden="true" />
                Gratuit, en français, sans installation
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-dark-50 sm:text-5xl">
                Logiciel de gestion de club de poker :{' '}
                <span className="gradient-text">gérez vos parties entre amis</span>
              </h1>
              <p className="mt-6 text-lg text-dark-300">
                Organiser une partie de poker, c&apos;est trouver une date, compter les joueurs,
                noter les caves et les recaves, refaire les comptes en fin de soirée et tenir un
                classement que tout le monde conteste. Fish Academy est l&apos;application qui fait
                tout cela pour vous, que vous soyez cinq amis autour d&apos;une table ou un club de
                cinquante membres.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <AppLink location="software_hero" className="btn-primary group">
                  Créer ma communauté gratuitement
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </AppLink>
                <Link href="/solution" className="btn-secondary">
                  Voir les écrans
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-dark-700 shadow-2xl shadow-black/50">
              <Image
                src="/images/app/fishacademy_session_encours.png"
                alt="Session de cash game en cours dans Fish Academy : classement live, caves et recaves"
                width={1366}
                height={1147}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-title">Ce que fait Fish Academy pour votre groupe</h2>
            <p className="section-subtitle">
              Une application pensée pour l&apos;organisateur de parties privées : tout ce qui
              prenait une soirée de tableur tient en quelques clics.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-dark-700 bg-dark-800 p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-900/50 text-primary-400">
                    <feature.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-dark-100">{feature.title}</h3>
                </div>
                <p className="mt-4 text-dark-300">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pour qui */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-title">Pour qui ?</h2>
            <p className="section-subtitle">
              Fish Academy s&apos;adapte à la taille de votre groupe, de la table unique au club
              structuré.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((audience) => (
              <div key={audience.title} className="rounded-2xl bg-dark-800 p-6">
                <h3 className="text-lg font-semibold text-dark-100">{audience.title}</h3>
                <p className="mt-3 text-dark-300">{audience.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparaison */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title">Fish Academy, Excel ou une application anglaise ?</h2>
            <p className="mt-4 text-dark-300">
              Soyons honnêtes : un tableur bien construit fonctionne. Beaucoup d&apos;organisateurs
              tiennent leurs comptes sur Excel ou Google Sheets depuis des années. Le problème
              n&apos;est pas le calcul, c&apos;est tout le reste : la saisie pendant la partie, le
              fichier que personne d&apos;autre ne consulte, la formule écrasée par erreur et
              l&apos;historique qui disparaît quand l&apos;organisateur change.
            </p>
            <p className="mt-4 text-dark-300">
              Les applications anglophones de home game sont souvent solides, mais elles sont
              pensées pour un public américain, en anglais, et réservent fréquemment leurs
              meilleures fonctions à un abonnement. Si vous cherchez seulement un chronomètre de
              blinds, une application de timer suffit. Si vous voulez organiser la vie du groupe sur
              toute une saison, Fish Academy est fait pour ça.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl overflow-x-auto rounded-2xl border border-dark-700">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">
                Comparaison entre Fish Academy, un tableur et une application anglophone
              </caption>
              <thead className="bg-dark-800 text-dark-100">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Critère
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-primary-300">
                    Fish Academy
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Excel / Google Sheets
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Application anglophone
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700 bg-dark-900 text-dark-300">
                {comparison.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="px-4 py-3 font-medium text-dark-100">
                      {row.criterion}
                    </th>
                    <td className="px-4 py-3 text-dark-100">{row.fish}</td>
                    <td className="px-4 py-3">{row.excel}</td>
                    <td className="px-4 py-3">{row.english}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Démarrer */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title">Démarrer en quatre étapes</h2>
            <ol className="mt-8 space-y-6">
              {[
                ['Créez votre compte', 'Une adresse e-mail, un prénom, un mot de passe.'],
                [
                  'Créez votre communauté',
                  'Donnez-lui le nom de votre groupe ou de votre club et ouvrez votre première saison.',
                ],
                [
                  'Invitez vos joueurs',
                  'Chacun reçoit un e-mail et rejoint le groupe en un clic. Nommez un trésorier si vous le souhaitez.',
                ],
                [
                  'Planifiez la première session',
                  'Cash game ou tournoi, date et lieu : les joueurs s’inscrivent, vous n’avez plus qu’à distribuer les cartes.',
                ],
              ].map(([title, text], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary-500 font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-dark-100">{title}</h3>
                    <p className="mt-1 text-dark-300">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <AppLink location="software_steps" className="btn-primary mt-10 inline-flex">
              Créer ma communauté gratuitement
            </AppLink>
          </div>
        </div>
      </section>

      {/* Cadre */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title">Un outil pour des parties privées entre amis</h2>
            <p className="mt-4 text-dark-300">
              Fish Academy sert à organiser des parties privées, entre personnes qui se connaissent.
              L&apos;application ne propose aucun jeu en ligne, ne met pas en relation des inconnus
              et ne prend aucune commission. Elle tient le registre de vos soirées : sessions,
              jetons, résultats, points et classements. Pour connaître les règles qui encadrent les
              parties entre amis, lisez notre article sur{' '}
              <Link
                href="/blog/poker-entre-amis-loi-france"
                className="text-primary-400 hover:underline"
              >
                le poker entre amis et la loi en France
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="section-padding bg-dark-900">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title">Nos guides pour organiser vos parties</h2>
            <ul className="mt-8 space-y-4">
              {guides.map((guide) => (
                <li key={guide.href} className="rounded-xl bg-dark-800 p-5">
                  <Link
                    href={guide.href}
                    className="font-semibold text-primary-400 transition-colors hover:text-primary-300"
                  >
                    {guide.label}
                  </Link>
                  <p className="mt-1 text-sm text-dark-400">{guide.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title text-center">Questions fréquentes</h2>
            <div className="mt-10">
              <FaqAccordion items={faqItems} />
            </div>
            <p className="mt-8 text-center text-sm text-dark-400">
              Une autre question ?{' '}
              <Link href={CONTACT_PATH} className="text-primary-400 hover:underline">
                Écrivez-nous
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaSection
        location="software_cta"
        title="Votre prochaine partie, sans tableur"
        description="Créez votre communauté Fish Academy, invitez vos joueurs et lancez votre saison. C’est gratuit."
        secondaryCta={{ label: 'Lire le blog', href: '/blog' }}
      />
    </>
  )
}
