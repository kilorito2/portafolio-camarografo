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
 *
 * El separador entre palabras es un non-breaking space (código de escape
 * U+00A0), no un espacio normal: un espacio común al final de un
 * `inline-block` se colapsa a ancho cero (los navegadores tratan el
 * contenido de cada inline-block como su propia "línea" a efectos de
 * recorte de whitespace), lo que pega las palabras entre sí. El nbsp no se
 * colapsa. Se escribe como secuencia de escape (no como carácter crudo en
 * el archivo) para que sea visible/greppable en vez de invisible.
 */
export function SplitText({ text, as: Tag = "p", className, wordClassName }: SplitTextProps) {
  const words = text.split(" ")
  // eslint-disable-next-line no-irregular-whitespace -- U+00A0 real e intencional
  const NBSP = " "

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i} className={`split-text-word inline-block ${wordClassName ?? ""}`}>
            {word}
            {i < words.length - 1 ? NBSP : ""}
          </span>
        ))}
      </span>
    </Tag>
  )
}
