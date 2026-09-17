import type { ElementType } from "react"

interface SplitTextProps {
  text: string
  as?: ElementType
  className?: string
  wordClassName?: string
}

/**
 * Split por palabra (no por letra: cientos de spans de una sola letra no
 * aportan al reveal y sí al costo de layout). El texto completo vive en
 * `aria-label` del contenedor; cada palabra individual es `aria-hidden` —
 * un lector de pantalla anuncia la oración entera una sola vez, nunca
 * palabra por palabra. `useStaggerReveal` (Fase 5, en el componente que usa
 * esto) anima los spans `.split-text-word` — acá solo se arma el markup.
 */
export function SplitText({ text, as: Tag = "p", className, wordClassName }: SplitTextProps) {
  const words = text.split(" ")

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`split-text-word inline-block ${wordClassName ?? ""}`}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  )
}
