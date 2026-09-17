import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let registered = false

/**
 * Registra ScrollTrigger una sola vez sin importar cuántos componentes
 * llamen a esto (SPEC.md §4). Llamar al principio de cada efecto que use
 * ScrollTrigger, antes de crear cualquier trigger.
 */
export function ensureGsapRegistered() {
  if (registered) return
  gsap.registerPlugin(ScrollTrigger)
  registered = true
}

export { gsap, ScrollTrigger }
