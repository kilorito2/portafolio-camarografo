import type { RefObject } from "react"
import { gsap } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"
import { motionTokens } from "../lib/motion-tokens"
import { useGsapContext } from "./useGsapContext"

/**
 * Intro del hero: la sección se ancla (pin) un tramo extra de scroll; el
 * video sigue reproduciendo solo (no está atado al scroll — eso fue
 * decisión explícita del usuario), y mientras el visitante scrollea dentro
 * de ese tramo van apareciendo el nombre (palabra por palabra) y el
 * subtítulo; recién al terminar se libera el scroll normal. El scroll cue
 * tiene además un loop sutil propio mientras está quieto.
 *
 * Con prefers-reduced-motion no hay pin ni scroll-jacking de ningún tipo:
 * nombre y subtítulo quedan visibles de entrada, como una sección normal.
 */
export function useHeroIntro(
  heroRef: RefObject<HTMLElement | null>,
  nameWordSelector: string,
  subtitleRef: RefObject<HTMLElement | null>,
  cueRef: RefObject<HTMLElement | null>,
) {
  useGsapContext(
    heroRef,
    () => {
      if (!motionConfig.shouldAnimate()) return

      const nameWords = gsap.utils.toArray<HTMLElement>(nameWordSelector, heroRef.current)

      gsap.set(nameWords, { opacity: 0, y: motionTokens.distance.sm })
      gsap.set(subtitleRef.current, { opacity: 0, y: motionTokens.distance.sm })

      gsap.to(cueRef.current, {
        y: 10,
        duration: motionTokens.duration.slow,
        ease: motionTokens.ease.loop,
        repeat: -1,
        yoyo: true,
      })

      gsap
        .timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
          },
        })
        .to(nameWords, {
          opacity: 1,
          y: 0,
          stagger: motionTokens.stagger.normal,
          duration: 0.5,
          ease: motionTokens.ease.editorial,
        })
        .to(
          subtitleRef.current,
          { opacity: 1, y: 0, duration: 0.4, ease: motionTokens.ease.editorial },
          "-=0.2",
        )
        .to(cueRef.current, { opacity: 0, duration: 0.3 }, "-=0.2")
    },
    [heroRef, nameWordSelector, subtitleRef, cueRef],
  )
}
