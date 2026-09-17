import { useRef } from "react"
import { useStaggerReveal } from "../../hooks/useStaggerReveal"
import { workProjects } from "../../lib/assets"

/**
 * Layout asimétrico deliberado (no un grid uniforme de cards idénticas):
 * cada proyecto tiene su propio span/aspect ratio/offset. Keyeado por
 * `slug`, no por posición — reordenar `workProjects` en assets.ts no
 * desincroniza el layout de cada item.
 */
const LAYOUT_BY_SLUG: Record<string, { span: string; aspect: string }> = {
  "sombras-largas": { span: "md:col-span-7", aspect: "aspect-[3/4]" },
  "rio-interior": { span: "md:col-span-5 md:mt-20", aspect: "aspect-[4/3]" },
  contraluz: { span: "md:col-span-4", aspect: "aspect-[3/4]" },
  "estado-de-espera": { span: "md:col-span-8", aspect: "aspect-video" },
  "polvo-de-sol": { span: "md:col-span-6 md:col-start-4 md:mt-12", aspect: "aspect-[4/3]" },
}
const DEFAULT_LAYOUT = { span: "md:col-span-6", aspect: "aspect-[4/3]" }

export function SelectedWork() {
  const gridRef = useRef<HTMLDivElement>(null)

  useStaggerReveal(gridRef, ".work-item")

  return (
    <section className="bg-ink px-gutter py-section">
      <h2 className="mb-16 font-serif text-h1 text-cream">Selected Work</h2>

      <div ref={gridRef} className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
        {workProjects.map((project) => {
          const layout = LAYOUT_BY_SLUG[project.slug] ?? DEFAULT_LAYOUT
          return (
            <article key={project.slug} className={`work-item ${layout.span}`}>
              <div className={`overflow-hidden bg-ink-soft ${layout.aspect}`}>
                <img
                  src={project.image.url}
                  alt={project.image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-cream">{project.title}</h3>
              <div className="mt-1 flex items-baseline justify-between font-sans text-sm">
                <span className="text-clay">{project.category}</span>
                <span className="text-fog">{project.year}</span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
