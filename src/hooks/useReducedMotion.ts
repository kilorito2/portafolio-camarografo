import { useEffect, useState } from "react"
import { motionConfig } from "../lib/motion-config"

/**
 * Devuelve true si el usuario pidió prefers-reduced-motion, y se actualiza
 * si lo cambia en vivo (no requiere recargar la página).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => motionConfig.prefersReduced())

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(mql.matches)
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return reduced
}
