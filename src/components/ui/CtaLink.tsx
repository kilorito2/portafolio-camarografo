import type { AnchorHTMLAttributes, ReactNode } from "react"

const TONES = {
  cream: "text-cream",
  fog: "text-fog",
} as const

interface CtaLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  tone?: keyof typeof TONES
}

/**
 * Link/CTA base del sitio: subrayado que crece desde el centro al hover/focus,
 * color pasa a gold. Sin flecha ni decoración añadida — el tratamiento
 * tipográfico ya comunica que es interactivo.
 *
 * El color de reposo se controla con `tone`, no con `className` — dos
 * utilidades de color en el mismo elemento (una acá, otra en el caller)
 * compiten sin orden determinístico en Tailwind.
 */
export function CtaLink({ children, tone = "cream", className = "", ...props }: CtaLinkProps) {
  return (
    <a
      {...props}
      className={`group relative inline-block transition-colors duration-300 ease-editorial hover:text-gold focus-visible:text-gold focus-visible:outline-none ${TONES[tone]} ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-gold transition-all duration-300 ease-editorial group-hover:w-full group-focus-visible:w-full"
      />
    </a>
  )
}
