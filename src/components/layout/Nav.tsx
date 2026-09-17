import { CtaLink } from "../ui/CtaLink"

/**
 * Barra fija superior tipo "letterbox" de cine — franja sólida angosta,
 * no una nav transparente-que-se-solidifica-al-scrollear (eso pide JS de
 * scroll que no hace falta acá). Referencia deliberada al lenguaje de
 * cineasta, no un patrón de nav genérico.
 */
export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-ink px-gutter py-4">
      <span className="font-sans text-sm font-medium tracking-wide text-cream">
        Emilia Duarte
      </span>
      <CtaLink href="mailto:hola@emiliaduarte.com" tone="fog" className="font-sans text-sm">
        Contacto
      </CtaLink>
    </header>
  )
}
