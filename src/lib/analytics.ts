declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Envoie l'événement GA4 `cta_app_click`. `window.gtag` n'existe qu'après acceptation des
 * cookies de mesure (voir CookieConsent) : sans accord, rien n'est envoyé.
 */
export function trackAppClick(ctaLocation: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', 'cta_app_click', {
    cta_location: ctaLocation,
    transport_type: 'beacon',
  })
}
