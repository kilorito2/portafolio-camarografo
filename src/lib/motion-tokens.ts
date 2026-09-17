/**
 * Tokens de motion (Fase 4 — foundations). Todo componente que anime con
 * GSAP debe sacar sus valores de acá, nunca hardcodear duración/ease/
 * distancia inline (ver SPEC.md §4).
 */
export const motionTokens = {
  duration: {
    fast: 0.4,
    normal: 0.9,
    slow: 1.4,
  },
  ease: {
    // Mismo cubic-bezier que `ease-editorial` en tailwind.config.ts, en
    // formato que GSAP acepta directo como string de ease.
    editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
    linear: "none",
    // Oscilación suave para loops (yoyo), no para reveals de una sola vez.
    loop: "sine.inOut",
  },
  distance: {
    sm: 16,
    md: 32,
    lg: 56,
  },
  stagger: {
    tight: 0.06,
    normal: 0.1,
  },
} as const
