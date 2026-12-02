import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'
import { SITE_URL } from '@/lib/links'
import { DEFAULT_OG_IMAGE, RSS_ALTERNATE, SITE_NAME } from '@/lib/seo'

// Identifiant servi en production (l'ancien G-3S3LR8C19D du dépôt n'y était plus utilisé).
const GA_MEASUREMENT_ID = 'G-D9X90HXDCE'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const DEFAULT_TITLE = 'Fish Academy - Organisez vos parties de poker entre amis'
const DEFAULT_DESCRIPTION =
  'Fish Academy simplifie la logistique, les achats, les caves, les comptes et le suivi de saison pour vos parties de poker privées entre amis.'

// Pas de canonical ici : chaque page déclare la sienne (une canonical de layout serait héritée
// par toutes les pages qui n'en ont pas et pointerait vers l'accueil).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Fish Academy',
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    types: RSS_ALTERNATE,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/images/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-dark-950 text-dark-100">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent measurementId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  )
}
