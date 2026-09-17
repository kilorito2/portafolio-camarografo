import type { ElementType } from "react"

interface SplitTextProps {
  text: string
  as?: ElementType
  className?: string
  wordClassName?: string
}

/**
 * Split por palabra (no por letra: cientos de spans de una sola letra no
 * aportan al reveal y sí al costo de layout). El texto real vive en un nodo
 * `sr-only` (oculto visualmente, legible por lectores de pantalla/braille);
 * la versión decorativa animable (`.split-text-word`) es `aria-hidden`.
 *
 * `aria-label` en un `<p>` sin rol ARIA explícito es un atributo prohibido
 * por spec (falla `aria-prohibited-attr` en axe/Lighthouse) — por eso el
 * texto real es un nodo de texto, no un atributo.
 */
export function SplitText({ text, as: Tag = "p", className, wordClassName }: SplitTextProps) {
  const words = text.split(" ")

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className={`split-text-word inline-block ${wordClassName ?? ""}`}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  )
}
