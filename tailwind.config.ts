import type { Config } from "tailwindcss"

/**
 * Dirección de diseño (Fase 2 — ecc:frontend-design-direction)
 *
 * Tono: editorial, cinematográfico, íntimo, contemplativo. Referencia: pear.no.
 * Paleta acotada y cálida, derivada del hero video (golden hour, contraluz) —
 * rango tonal de negro cálido a crema con dos acentos dorado/terracota, en
 * vez de una paleta multi-hue: la restricción es la decisión de diseño.
 * Tipografía: Fraunces (serif editorial, variable opsz+wght, carga personalidad)
 * para títulos/display + Inter (sans neutra) para cuerpo/metadata — la
 * jerarquía vive en el contraste de familias, no en decoración.
 * Fuentes cargadas vía Google Fonts en index.html.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15110D", // negro cálido — fondo primario
        "ink-soft": "#1F1A14", // negro cálido, un tono más claro — secciones alternadas
        cream: "#F6EFE4", // crema — texto sobre ink, fondos claros
        gold: "#C9A227", // dorado — acento primario (CTA, subrayados, hover)
        clay: "#9B5B36", // terracota — acento secundario (links, bordes activos)
        fog: "#A99C8A", // gris cálido — texto secundario/metadata sobre ink
      },
      fontFamily: {
        serif: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(3.5rem, 9vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        h1: ["clamp(2rem, 4.5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        h2: ["clamp(1.5rem, 2.8vw, 2.25rem)", { lineHeight: "1.2" }],
        lead: ["clamp(1.125rem, 1.6vw, 1.375rem)", { lineHeight: "1.5" }],
        caption: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
      },
      spacing: {
        gutter: "clamp(1.5rem, 6vw, 5rem)", // margen lateral de página
        section: "clamp(6rem, 14vw, 10rem)", // padding vertical entre secciones
      },
      gridTemplateColumns: {
        "asym-wide": "7fr 5fr", // texto ancho + imagen angosta (Approach)
        "asym-narrow": "5fr 7fr", // inverso
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)", // ease-out suave, sin rebote — motion Fase 4
      },
    },
  },
  plugins: [],
} satisfies Config
