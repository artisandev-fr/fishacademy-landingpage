'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'

const STORAGE_KEY = 'fa-cookie-consent'
// La CNIL recommande de redemander le choix au bout de 6 mois.
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180
export const OPEN_EVENT = 'fa:open-cookie-settings'

type Choice = 'granted' | 'denied'

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const { choice, date } = JSON.parse(raw) as { choice: Choice; date: number }
    if (choice !== 'granted' && choice !== 'denied') return null
    if (Date.now() - date > MAX_AGE_MS) return null
    return choice
  } catch {
    return null
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, date: Date.now() }))
  } catch {
    // Stockage indisponible (navigation privée) : le choix vaut pour la page en cours.
  }
}

function deleteAnalyticsCookies() {
  const host = window.location.hostname
  const domains = [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim()
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat') {
      domains.forEach((domain) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`
      })
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    }
  })
}

export default function CookieConsent({ measurementId }: { measurementId: string }) {
  const [choice, setChoice] = useState<Choice | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const stored = readChoice()
    setChoice(stored)
    setOpen(stored === null)
    // Filet de sécurité : sans accord, aucun cookie Google Analytics ne doit subsister.
    if (stored !== 'granted') deleteAnalyticsCookies()
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const decide = (next: Choice) => {
    const wasGranted = choice === 'granted'
    saveChoice(next)
    setChoice(next)
    setOpen(false)
    if (next === 'denied' && wasGranted) {
      // Google Analytics est déjà chargé : on le coupe, on efface ses cookies et on recharge sans lui.
      ;(window as unknown as Record<string, boolean>)[`ga-disable-${measurementId}`] = true
      deleteAnalyticsCookies()
      window.location.reload()
    }
  }

  return (
    <>
      {choice === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${measurementId}');
            `}
          </Script>
        </>
      )}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-dark-700 bg-dark-900/95 backdrop-blur"
        >
          <div className="container-custom flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-dark-300">
              <p id="cookie-consent-title" className="font-semibold text-dark-100">
                Mesure d&apos;audience
              </p>
              <p className="mt-1">
                Avec votre accord, nous utilisons Google Analytics pour savoir quelles pages sont
                consultées. Aucun cookie de mesure n&apos;est déposé si vous refusez.{' '}
                <Link href="/confidentialite" className="text-primary-400 underline">
                  En savoir plus
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button type="button" onClick={() => decide('denied')} className="btn-secondary">
                Refuser
              </button>
              <button type="button" onClick={() => decide('granted')} className="btn-secondary">
                Accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
