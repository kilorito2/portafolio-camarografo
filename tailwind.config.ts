import type { Config } from "tailwindcss"

// Paleta/tipografía/spacing reales: definidos en Fase 2 (ecc:frontend-design-direction).
// Acá solo va el scaffold mínimo para que Tailwind procese el proyecto.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config
