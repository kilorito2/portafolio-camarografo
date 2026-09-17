import { useEffect, type RefObject } from "react"
import { ensureGsapRegistered, gsap } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"
import { motionTokens } from "../lib/motion-tokens"

/**
 * Scroll cue del hero: loop sutil vertical + fade al hacer scroll.
 * Con prefers-reduced-motion, el cue queda estático (sin loop infinito) y
 * solo conserva el fade — que responde 1:1 al scroll del usuario, no es
 * una animación autoplay (SPEC.md §7.1).
 */
export function useScrollCue(
  cueRef: RefObject<HTMLElement | null>,
  heroRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!cueRef.current || !heroRef.current) return
    ensureGsapRegistered()

    // gsap.context() ata todo lo creado acá (tweens + su ScrollTrigger) a
    // este scope: ctx.revert() en el cleanup los destruye a todos sin
    // tocar los ScrollTrigger de otras secciones.
    const ctx = gsap.context(() => {
      if (motionConfig.shouldAnimate()) {
        gsap.to(cueRef.current, {
          y: 10,
          duration: 1.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        })
      }

      gsap.to(cueRef.current, {
        opacity: 0,
        ease: motionTokens.ease.linear,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "60% top",
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [cueRef, heroRef])
}
