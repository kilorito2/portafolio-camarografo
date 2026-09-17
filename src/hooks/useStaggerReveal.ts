import { useEffect, type RefObject } from "react"
import { ensureGsapRegistered, gsap } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"
import { motionTokens } from "../lib/motion-tokens"

interface StaggerRevealOptions {
  stagger?: number
  distance?: number
  start?: string
}

/**
 * Fade+translate con stagger para los hijos de `itemSelector` dentro de
 * `containerRef`, al entrar en viewport, una sola vez (SPEC.md §7.3). Sirve
 * tanto para el grid de Selected Work como para las palabras del split-text
 * del Statement — el mecanismo es el mismo, solo cambian selector/timing.
 *
 * Si prefers-reduced-motion está activo, no toca `opacity`/`y` en absoluto:
 * los items quedan en su estado natural (visible) en vez de ocultarse sin
 * disparador — nunca hay contenido en opacity:0 sin animación que lo revele.
 */
export function useStaggerReveal(
  containerRef: RefObject<HTMLElement | null>,
  itemSelector: string,
  options: StaggerRevealOptions = {},
) {
  const { stagger = motionTokens.stagger.normal, distance = motionTokens.distance.md, start = "top 80%" } = options

  useEffect(() => {
    if (!containerRef.current || !motionConfig.shouldAnimate()) return
    ensureGsapRegistered()

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(itemSelector, containerRef.current)
      if (items.length === 0) return

      gsap.set(items, { opacity: 0, y: distance })
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: motionTokens.duration.normal,
        ease: motionTokens.ease.editorial,
        stagger,
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          once: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [containerRef, itemSelector, stagger, distance, start])
}
