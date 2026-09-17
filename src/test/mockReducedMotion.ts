/**
 * Pisa `window.matchMedia` para que `(prefers-reduced-motion: reduce)`
 * matchee según `matches`. Usar en un test puntual; el setup global ya
 * deja `matches: false` por defecto para todo lo demás.
 */
export function setPrefersReducedMotion(matches: boolean) {
  window.matchMedia = (query: string) =>
    ({
      matches: query.includes("prefers-reduced-motion") ? matches : false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
