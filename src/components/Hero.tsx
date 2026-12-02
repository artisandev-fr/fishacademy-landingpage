import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import AppLink from '@/components/AppLink'
import { CONTACT_PATH } from '@/lib/links'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="container-custom relative z-10 py-16 md:py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <div className="max-w-xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 text-sm font-medium text-primary-300 ring-1 ring-primary-500/30">
              <CheckCircle className="h-4 w-4" aria-hidden="true" />
              100 % gratuit pour votre groupe
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-dark-50 sm:text-5xl lg:text-6xl">
              Organisez vos parties de poker entre amis,{' '}
              <span className="gradient-text">sans prise de tête.</span>
            </h1>
            <p className="mt-6 text-lg text-dark-300 md:text-xl">
              Fish Academy est l&apos;application gratuite pour organiser vos parties : caves et
              recaves, tournois, classements de saison et comptes du groupe, au même endroit.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <AppLink location="home_hero" className="btn-primary group">
                Créer ma communauté gratuitement
                <ArrowRight
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </AppLink>
              <Link href="/solution" className="btn-secondary">
                Découvrir la solution
              </Link>
            </div>
            <p className="mt-4 text-sm text-dark-400">
              Gratuit, sans engagement. Une question ?{' '}
              <Link href={CONTACT_PATH} className="text-primary-400 hover:underline">
                Contactez-nous
              </Link>
              .
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
              <Image
                src="/images/hero-friends-game.png"
                alt="Partie de poker entre amis dans une ambiance conviviale"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-primary-600/20 opacity-60 blur-2xl" />
            <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-accent-600/20 opacity-60 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-primary-900/30 opacity-50 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-accent-900/30 opacity-50 blur-3xl" />
      </div>
    </section>
  )
}
