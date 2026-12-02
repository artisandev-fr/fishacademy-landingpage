import { APP_REGISTER_URL } from '@/lib/links'

/**
 * Ancienne page « Bientôt disponible » : l'application est en ligne, on envoie ses visiteurs
 * vers l'inscription (redirection permanente 308).
 */
function redirectToRegister() {
  return new Response(null, { status: 308, headers: { Location: APP_REGISTER_URL } })
}

export const GET = redirectToRegister
export const HEAD = redirectToRegister
