import { useRef } from "react"
import { SplitText } from "../ui/SplitText"
import { useStaggerReveal } from "../../hooks/useStaggerReveal"
import { motionTokens } from "../../lib/motion-tokens"

const STATEMENT =
  "Fotografío el instante antes de que la luz se vaya. Cada encuadre es una espera — no busco el gesto perfecto, busco el gesto verdadero."

export function Statement() {
  const containerRef = useRef<HTMLDivElement>(null)

  useStaggerReveal(containerRef, ".split-text-word", {
    stagger: motionTokens.stagger.tight,
    distance: motionTokens.distance.sm,
  })

  return (
    <section className="bg-ink px-gutter py-section">
      <div ref={containerRef} className="grid grid-cols-1 gap-8 md:grid-cols-asym-narrow">
        <div aria-hidden="true" />
        <SplitText
          as="p"
          text={STATEMENT}
          className="max-w-xl font-serif text-h2 leading-snug text-cream"
        />
      </div>
    </section>
  )
}
