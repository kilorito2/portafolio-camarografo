import { useRef } from "react"
import { CtaLink } from "../ui/CtaLink"
import { useStaggerReveal } from "../../hooks/useStaggerReveal"
import { motionTokens } from "../../lib/motion-tokens"

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null)

  useStaggerReveal(containerRef, ".reveal-target", { distance: motionTokens.distance.lg })

  return (
    <section className="bg-ink px-gutter py-section text-center">
      <div ref={containerRef}>
        <CtaLink
          href="mailto:hola@emiliaduarte.com"
          aria-label="Escribir a Emilia Duarte por email a hola@emiliaduarte.com"
          className="reveal-target inline-block font-serif text-display"
        >
          Trabajemos juntos
        </CtaLink>
      </div>
    </section>
  )
}
