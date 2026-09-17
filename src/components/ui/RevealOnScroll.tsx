import type { ElementType, ReactNode } from "react"

interface RevealOnScrollProps {
  children: ReactNode
  as?: ElementType
  className?: string
}

/**
 * Envoltorio para reveals on-scroll. Por ahora es un passthrough — el
 * contenido está siempre visible en el DOM (Fase 3: sin animación). La
 * animación GSAP/ScrollTrigger se agrega en Fase 4/5 sin cambiar esta API,
 * así los componentes que ya la usan no se tocan de nuevo.
 */
export function RevealOnScroll({ children, as: Tag = "div", className }: RevealOnScrollProps) {
  return <Tag className={className}>{children}</Tag>
}
