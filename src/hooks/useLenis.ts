import Lenis from "lenis"
import { useEffect } from "react"
import { ensureGsapRegistered, gsap, ScrollTrigger } from "../lib/gsap"
import { motionConfig } from "../lib/motion-config"

let lenis: Lenis | null = null

/**
 * Instancia global de Lenis sincronizada con el ticker de GSAP (así
 * ScrollTrigger y el smooth scroll comparten el mismo reloj — SPEC.md §4).
 * Llamar una sola vez, en la raíz de la app.
 *
 * Con prefers-reduced-motion no se crea Lenis: el scroll nativo del browser
 * es más predecible y evita el mareo que el scroll-hijacking puede causar
 * a usuarios con sensibilidad vestibular.
 */
export function useLenis() {
  useEffect(() => {
    ensureGsapRegistered()

    if (motionConfig.prefersReduced()) return

    if (!lenis) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })

      lenis.on("scroll", ScrollTrigger.update)

      gsap.ticker.add((time) => {
        lenis?.raf(time * 1000)
      })
      gsap.ticker.lagSmoothing(0)
    }

    // Sin cleanup a propósito: `lenis` es un singleton de por vida de la
    // app (App nunca se desmonta en producción). Destruirlo acá rompería
    // el double-invoke de React StrictMode en dev sin ganar nada en prod.
  }, [])
}
