import { useEffect, type DependencyList, type RefObject } from "react"
import { ensureGsapRegistered, gsap } from "../lib/gsap"

/**
 * Boilerplate compartido de los hooks de motion: registra ScrollTrigger,
 * crea un `gsap.context()` acotado a `scope` y lo revierte en el cleanup.
 * `scope` es el elemento que ya tiene que estar montado (si no, no anima).
 */
export function useGsapContext(
  scope: RefObject<Element | null>,
  setup: () => void,
  deps: DependencyList,
) {
  useEffect(() => {
    if (!scope.current) return
    ensureGsapRegistered()

    const ctx = gsap.context(setup, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps las define el caller
  }, deps)
}
