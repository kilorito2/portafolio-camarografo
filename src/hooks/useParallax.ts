import type { RefObject } from "react"
import { gsap } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"
import { motionTokens } from "../lib/motion-tokens"
import { useGsapContext } from "./useGsapContext"

interface ParallaxOptions {
  distance?: number
}

/**
 * Parallax scroll-linked (ScrollTrigger `scrub`, no
 * `background-attachment: fixed`) — SPEC.md §7.4. `targetRef` se mueve de
 * -distance a +distance mientras `containerRef` cruza el viewport completo.
 *
 * El componente que use esto debe envolver `targetRef` en un contenedor
 * `overflow-hidden` y dejar la imagen más alta que el frame visible, para
 * que el desplazamiento no la despegue del marco.
 *
 * Con prefers-reduced-motion, el hook no aplica ningún transform: la imagen
 * queda en su posición natural, sin salto ni desincronía.
 */
export function useParallax(
  containerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {},
) {
  const { distance = motionTokens.distance.lg } = options

  useGsapContext(
    containerRef,
    () => {
      if (!targetRef.current || !motionConfig.shouldAnimate()) return

      gsap.fromTo(
        targetRef.current,
        { y: -distance },
        {
          y: distance,
          ease: motionTokens.ease.linear,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      )
    },
    [containerRef, targetRef, distance],
  )
}
