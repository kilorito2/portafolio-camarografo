# Todo — Portfolio Emilia Duarte

Ver `tasks/plan.md` para contexto/dependencias completas. Orden estricto, no saltear.

## Fase 0 — Setup
- [x] Scaffold Vite + React 18 + TS
- [x] Tailwind instalado y configurado (tokens vacíos)
- [x] GSAP + ScrollTrigger + Lenis instalados
- [x] Oxlint (lint) + Vitest + RTL configurados — ver nota abajo sobre ESLint→oxlint
- [x] git init + commit inicial (confirmado con usuario)
- [x] Estructura de carpetas creada parcialmente — src/lib y src/styles con contenido
      real; components/hooks se crean en Fase 5 al usarse (evitar carpetas vacías)

## Fase 1 — Assets (Cloudinary)
- [x] Video subido a Cloudinary
- [x] Variantes MP4/WebM (full + mobile 750w) + poster generadas
- [x] 5 imágenes placeholder Selected Work — frames del propio video (ver nota:
      cuota de generación IA agotada, decisión confirmada con el usuario)
- [x] 1 imagen placeholder Approach — frame del video
- [x] `src/lib/assets.ts` con URLs centralizadas

**Notas de implementación (desvíos del plan original, decididos en curso):**
- El scaffold actual de Vite trae **oxlint** en vez de ESLint por defecto; se
  mantuvo así (más rápido, zero-config) en lugar de instalar ESLint aparte.
- Cloudinary Free plan sin cuota de `image_generation` (50/50 usada) → los 6
  placeholders son frames extraídos del hero video (distinto timestamp/crop
  c/u) en vez de imágenes generadas por IA. Confirmado con el usuario.

## Fase 2 — Design direction (ecc:frontend-design-direction) ✅
- [x] Paleta cálida como tokens Tailwind (ink/cream/gold/clay/fog)
- [x] Serif editorial (Fraunces) + sans neutra (Inter) elegidas
- [x] Sistema de spacing/grid asimétrico definido

## Fase 3 — Maquetación base (frontend-design + ecc:frontend-ui-engineering) ✅
- [x] Layout shell (App, Nav "letterbox", Footer)
- [x] Primitivos UI (RevealOnScroll, SplitText, CtaLink) — fix: CtaLink
      usaba `text-current` + className con color externo (colisión de
      utilidades Tailwind); ahora usa un prop `tone` explícito

## Fase 4 — Motion spec (motion-foundations → motion-patterns → motion-advanced) ✅
- [x] Tokens de motion + reduced-motion guard + setup GSAP/Lenis
- [x] Comportamiento hero video (visibility pause) + scroll cue + stagger grid
- [x] Split-text Statement (split manual por palabra, sin plugin SplitText
      premium) + parallax Approach

## Fase 5 — React build (por sección) ✅
- [x] Providers/layout global (useLenis en App)
- [x] Hero, Statement, Selected Work, Approach, Contact — todas construidas
- [x] Integración final en App.tsx
- [x] Verificado en browser real (Chrome DevTools MCP): sin errores de
      consola, reduced-motion funcional (no solo por lectura de código),
      responsive 375px con scroll real, hero/nav/footer OK en fresh load

## Fase 6 — code-simplify ✅
- [x] Removido RevealOnScroll.tsx (dead code, nunca importado)
- [x] Extraído useGsapContext (boilerplate duplicado en 3 hooks)
- [x] Fix: duration/ease hardcodeados en useScrollCue → motion-tokens.ts

## Fase 7 — Tests (agent-skills:test + ecc:react-test) ✅
- [x] Mocks de matchMedia + ResizeObserver (ausentes en jsdom) en setup.ts
- [x] Hero, SplitText, Contact, App (smoke + reduced-motion) — 8 tests, todos pasan
- [x] ecc:react-test review: 1 fix de calidad de query (article role vs CSS class)

## Fase 8 — Review final (agent-skills:review) ✅
- [x] Revisión 5 ejes — sin Critical; fix de acoplamiento frágil grid↔assets
      (slug-based en vez de índice) + margen de parallax ampliado
- [x] Verificado breakpoint 768px explícito (antes sin cubrir)

## Fase 9 — Ship (agent-skills:ship) ✅ GO
- [x] Build de producción limpio (npm run build, TS strict)
- [x] Lighthouse mobile: Accessibility 100, SEO 100, Best Practices 77
      (resto: cookies de terceros de Cloudinary + llms.txt experimental,
      no aplicable/no fixable desde el código)
- [x] Performance trace real (4x CPU throttle, Fast 4G, mobile viewport):
      LCP 975ms, CLS 0.00 — fuertes Core Web Vitals
- [x] Fan-out review (code-reviewer + security-auditor + test-engineer):
      security 0 findings/GO; code-review 2 Important (tsconfig strict +
      contraste del hero) + 4 Suggestions, todos corregidos; test-engineer
      4 gaps reales, los 4 cerrados con tests nuevos (18 tests, 9 archivos)
- [ ] Score numérico de Lighthouse Performance (0-100) — NO confirmado:
      la herramienta disponible excluye esa categoría; haría falta el CLI
      de Lighthouse o PageSpeed Insights sobre una URL pública ya deployada
- [ ] Elegir hosting (Netlify/Vercel/GitHub Pages/otro) — decisión del usuario
- [ ] Dominio propio (opcional) — decisión del usuario
- [ ] Fotos reales del fotógrafo — reemplazar los frames del video usados
      como placeholder en Selected Work/Approach (decisión ya tomada con
      el usuario, ver src/lib/assets.ts)
