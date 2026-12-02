import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AppLink from '@/components/AppLink'
import { CONTACT_PATH } from '@/lib/links'

interface CtaLink {
  label: string
  href: string
}

interface CtaSectionProps {
  title?: string
  description?: string
  /** Valeur `cta_location` de l'événement GA4 du bouton principal (inscription). */
  location: string
  primaryLabel?: string
  secondaryCta?: CtaLink | null
  /** Affiche le lien contact secondaire sous les boutons. */
  showContact?: boolean
}

/** Bandeau d'appel à l'action : inscription gratuite dans l'application, puis lien secondaire. */
export default function CtaSection({
  title = 'Prêt à organiser vos prochaines parties ?',
  description = 'Créez votre communauté Fish Academy en quelques minutes : caves, tournois, classements et comptes du groupe, gratuitement.',
  location,
  primaryLabel = 'Créer ma communauté gratuitement',
  secondaryCta = { label: 'Découvrir la solution', href: '/solution' },
  showContact = true,
}: CtaSectionProps) {
  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-br from-primary-900 to-primary-950">
      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-primary-200">{description}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <AppLink
              location={location}
              className="btn group bg-white text-primary-900 hover:bg-primary-50"
            >
              {primaryLabel}
              <ArrowRight
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="btn border-2 border-white/30 text-white hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          {showContact && (
            <p className="mt-6 text-sm text-primary-200">
              Une question avant de vous lancer ?{' '}
              <Link href={CONTACT_PATH} className="font-medium text-white underline">
                Contactez-nous
              </Link>
            </p>
          )}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      </div>
    </section>
  )
}
