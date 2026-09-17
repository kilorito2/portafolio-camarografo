/**
 * Gate central de motion (Fase 4 — foundations). prefers-reduced-motion
 * pisa cualquier otra consideración — nunca se anima transform/scroll-jack
 * si el usuario lo pidió.
 */
export const motionConfig = {
  prefersReduced(): boolean {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  },

  shouldAnimate(): boolean {
    return !this.prefersReduced()
  },
}
