import type { RefObject } from "react"
import { gsap } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"
import { motionTokens } from "../lib/motion-tokens"
import { useGsapContext } from "./useGsapContext"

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
  useGsapContext(
    heroRef,
    () => {
      if (motionConfig.shouldAnimate()) {
        gsap.to(cueRef.current, {
          y: 10,
          duration: motionTokens.duration.slow,
          ease: motionTokens.ease.loop,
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
    },
    [cueRef, heroRef],
  )
}
