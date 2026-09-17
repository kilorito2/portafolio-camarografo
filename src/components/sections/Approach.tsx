import { useRef } from "react"
import { useParallax } from "../../hooks/useParallax"
import { approachImage } from "../../lib/assets"

const APPROACH_TEXT =
  "Trabajo despacio. Antes de levantar la cámara, miro: la luz, el silencio, lo que la persona no dice. Cada sesión empieza sin guion — dejo que la escena me muestre qué quiere ser fotografiada. El resultado nunca es una pose; es un acuerdo."

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useParallax(sectionRef, imageRef)

  return (
    <section ref={sectionRef} className="overflow-hidden bg-ink px-gutter py-section">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-asym-wide md:items-center">
        <div>
          <h2 className="mb-8 font-serif text-h1 text-cream">Approach</h2>
          <p className="max-w-xl font-sans text-lead text-fog">{APPROACH_TEXT}</p>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            ref={imageRef}
            src={approachImage.url}
            alt={approachImage.alt}
            loading="lazy"
            className="absolute inset-x-0 h-[140%] w-full object-cover"
            style={{ top: "-20%" }}
          />
        </div>
      </div>
    </section>
  )
}
