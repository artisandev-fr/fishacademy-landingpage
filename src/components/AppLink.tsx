'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { APP_REGISTER_URL } from '@/lib/links'
import { trackAppClick } from '@/lib/analytics'

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** Valeur du paramètre GA4 `cta_location` (ex. `home_hero`, `article_end`). */
  location: string
  /** Par défaut : la page d'inscription de l'application. */
  href?: string
  children: ReactNode
}

/** Lien vers l'application, qui envoie `cta_app_click` à GA4 si la mesure est acceptée. */
export default function AppLink({
  location,
  href = APP_REGISTER_URL,
  onClick,
  children,
  ...rest
}: AppLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        trackAppClick(location)
        onClick?.(event)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
