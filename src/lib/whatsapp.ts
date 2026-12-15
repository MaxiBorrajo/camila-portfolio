import { sitio } from '../data/sitio'

declare global {
  interface Window {
    dataLayer?: unknown[]
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

export const enlaceWhatsapp = (texto: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`

/** Registra el clic si la página tiene GTM, Meta Pixel o Google Analytics */
export function registrarContacto(origen: string, item = '') {
  try {
    ;(window.dataLayer ||= []).push({ event: 'cta_whatsapp', cta_source: origen, item })
    window.fbq?.('track', 'Contact')
    window.gtag?.('event', 'generate_lead', { cta_source: origen })
  } catch {
    // la medición nunca debe frenar el clic
  }
}
