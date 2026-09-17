import { useRef } from "react"
import { useHeroIntro } from "../../hooks/useHeroIntro"
import { useVideoVisibilityPause } from "../../hooks/useVideoVisibilityPause"
import { heroVideo } from "../../lib/assets"
import { SplitText } from "../ui/SplitText"
import { GrainOverlay } from "./GrainOverlay"

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)

  useVideoVisibilityPause(videoRef)
  useHeroIntro(heroRef, ".split-text-word", subtitleRef, cueRef)

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-ink">
      <video
        ref={videoRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={heroVideo.poster}
      >
        <source media="(max-width: 767px)" src={heroVideo.webmMobile} type="video/webm" />
        <source media="(max-width: 767px)" src={heroVideo.mp4Mobile} type="video/mp4" />
        <source src={heroVideo.webm} type="video/webm" />
        <source src={heroVideo.mp4} type="video/mp4" />
      </video>

      {/* Scrim base pareja + refuerzo concentrado detrás del bloque de
          texto (abajo): el nombre tiene que ser legible sin importar qué
          tan claro esté ese fotograma puntual del video — no es un
          gradiente decorativo, es una scrim de legibilidad funcional
          (mismo recurso que carteles de cine/streaming). */}
      <div aria-hidden="true" className="absolute inset-0 bg-ink/35" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/80 to-transparent" />
      <GrainOverlay />

      <div className="relative z-10 flex h-full flex-col justify-end px-gutter pb-28">
        <SplitText
          as="h1"
          text="Emilia Duarte"
          className="max-w-4xl font-serif text-display text-cream"
        />
        <p ref={subtitleRef} className="mt-4 max-w-sm font-sans text-lead text-fog">
          Fotografía y dirección de fotografía.
        </p>
      </div>

      <div
        ref={cueRef}
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 z-10 h-12 w-px -translate-x-1/2 bg-cream/60"
      />
    </section>
  )
}
