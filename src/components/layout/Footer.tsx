import { CtaLink } from "../ui/CtaLink"

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="flex flex-col gap-8 bg-ink px-gutter py-16 text-fog sm:flex-row sm:items-end sm:justify-between">
      <div className="font-serif text-lg text-cream">
        <p>Emilia Duarte</p>
        <p className="mt-1 font-sans text-xs text-fog">© {YEAR}</p>
      </div>
      <nav className="flex gap-6 font-sans text-sm">
        <CtaLink href="https://instagram.com/emiliaduarte" tone="fog" target="_blank" rel="noopener noreferrer">
          Instagram
        </CtaLink>
        <CtaLink href="https://vimeo.com/emiliaduarte" tone="fog" target="_blank" rel="noopener noreferrer">
          Vimeo
        </CtaLink>
      </nav>
    </footer>
  )
}
