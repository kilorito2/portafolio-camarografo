import type { ElementType } from "react"

interface SplitTextProps {
  text: string
  as?: ElementType
  className?: string
}

/**
 * Por ahora renderiza el texto completo tal cual (Fase 3: sin animación).
 * El split letra-por-letra y el reveal on-scroll se agregan en Fase 4/5 sin
 * cambiar esta API — el texto siempre está entero en el DOM, así que
 * lectores de pantalla, JS deshabilitado y reduced-motion nunca pierden
 * contenido.
 */
export function SplitText({ text, as: Tag = "p", className }: SplitTextProps) {
  return <Tag className={className}>{text}</Tag>
}
