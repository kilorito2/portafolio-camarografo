# Plan — Portfolio Emilia Duarte

Fuente: `SPEC.md`. Este plan cubre desde el scaffold hasta dejar las 6 secciones
implementadas y listas para testing/review/ship. No ejecuta todavía los pasos de
diseño/motion/build detallados en las fases 2-4 (se dejan como fases futuras con
su orden de dependencia, tal como pide el usuario) — solo se completan las fases
0 y 1 (setup + assets) en esta pasada de planificación, y se dejan como tareas
"ready" las fases siguientes.

## Grafo de dependencias (alto nivel)

```
Fase 0 Setup ──► Fase 1 Assets (Cloudinary) ──► Fase 2 Design Direction
                                                        │
                                                        ▼
                                              Fase 3 Design System / UI base
                                                        │
                                                        ▼
                                              Fase 4 Motion spec (foundations→patterns→advanced)
                                                        │
                                                        ▼
                                    Fase 5 React build (vertical slices por sección)
                                    Layout/Providers → Hero → Statement → Selected Work
                                    → Approach → Contact  (react-review al cerrar c/u)
                                                        │
                                                        ▼
                                     Fase 6 code-simplify ──► Fase 7 tests
                                                        │
                                                        ▼
                                              Fase 8 review final ──► Fase 9 ship
```

Regla de slicing: cada sección (Hero, Statement, Selected Work, Approach, Contact)
es una unidad vertical completa — componente + contenido + animación + review —
no se separan "todos los componentes" de "toda la animación" en capas horizontales.

## Fase 0 — Setup del proyecto
- [ ] 0.1 Scaffold Vite + React 18 + TS en el directorio actual (sin pisar
      `1000140308.mp4`, `SPEC.md`, `tasks/`).
- [ ] 0.2 Instalar y configurar Tailwind (tokens custom vacíos por ahora — la
      paleta/tipografía real la define la Fase 2).
- [ ] 0.3 Instalar GSAP, `@gsap/react` (o hook custom), ScrollTrigger, Lenis.
- [ ] 0.4 Configurar ESLint + Vitest + React Testing Library.
- [ ] 0.5 `git init` + primer commit (scaffold limpio) — confirmar con el usuario
      antes de crear el repo si no se pidió explícitamente.
- [ ] 0.6 Crear estructura de carpetas de `SPEC.md` §3 (vacías con `.gitkeep` o
      placeholders mínimos).

**Checkpoint:** `npm run dev` levanta una página en blanco sin errores de consola.

## Fase 1 — Pipeline de assets (Cloudinary)
- [ ] 1.1 Subir `1000140308.mp4` a Cloudinary (MCP `cloudinary-asset-mgmt`).
- [ ] 1.2 Generar variantes optimizadas: MP4 + WebM, poster frame automático,
      tamaños responsive si aplica.
- [ ] 1.3 Generar/subir 4-6 imágenes placeholder para Selected Work (vía
      `generate-image` o similar) con tags/carpeta clara (`portfolio/work/*`).
- [ ] 1.4 Generar/subir 1 imagen placeholder para Approach (`portfolio/approach/*`).
- [ ] 1.5 Centralizar todas las URLs resultantes en `src/lib/assets.ts` (constantes
      tipadas), para que ningún componente hardcodee una URL de Cloudinary suelta.

**Checkpoint:** `src/lib/assets.ts` exporta URLs válidas (video MP4/WebM/poster +
6 imágenes) y no hay ningún archivo pesado (>500KB) commiteado en el repo.

**Depende de:** Fase 0.

## Fase 2 — Design direction (`ecc:frontend-design-direction`)
- [ ] 2.1 Definir paleta cálida (dorados/negro cálido/crema) como tokens Tailwind.
- [ ] 2.2 Elegir serif editorial + sans neutra (con fallback system-safe), definir
      escala tipográfica.
- [ ] 2.3 Definir sistema de spacing/whitespace (grid asimétrico tipo revista).
- [ ] 2.4 Documentar decisiones en un token file (`tailwind.config.ts` + notas).

**Depende de:** Fase 1 (la paleta se deriva del video/imágenes reales).
**No ejecutar todavía** — próxima skill en la secuencia del usuario.

## Fase 3 — Maquetación base (`frontend-design` + `ecc:frontend-ui-engineering`)
- [ ] 3.1 Layout shell: `App.tsx`, Nav, Footer, contenedores de sección.
- [ ] 3.2 Componentes UI primitivos reutilizables (`RevealOnScroll`, `SplitText`,
      botón/CTA, etc. como shells sin animación todavía).

**Depende de:** Fase 2.

## Fase 4 — Motion spec (`ecc:motion-foundations` → `motion-patterns` → `motion-advanced`)
- [ ] 4.1 Foundations: tokens de motion (easing, duración, spring presets),
      guard de `prefers-reduced-motion`, setup central de GSAP+Lenis+ScrollTrigger.
- [ ] 4.2 Patterns: comportamiento del video hero (autoplay/pausa en visibility
      change, scroll cue loop), stagger del grid de Selected Work.
- [ ] 4.3 Advanced: split-text letra por letra del Statement, parallax con scrub
      del Approach.

**Depende de:** Fase 3.

## Fase 5 — React build (`ecc:react-build`), por slice vertical
Cada slice: implementar sección completa (markup + estilo + animación real usando
lo definido en Fase 4) → `ecc:react-review` → checkpoint → siguiente slice.

- [ ] 5.1 Providers/layout global (Lenis provider, ScrollTrigger setup, Nav, Footer)
- [ ] 5.2 Hero (video + grain overlay + nombre + scroll cue) — **review**
- [ ] 5.3 Statement (split-text reveal) — **review**
- [ ] 5.4 Selected Work (grid asimétrico + stagger reveal) — **review**
- [ ] 5.5 Approach (texto + parallax) — **review**
- [ ] 5.6 Contact (CTA + mailto) — **review**
- [ ] 5.7 Integración final: orden de secciones, scroll continuo, smoke test manual

**Depende de:** Fase 4.

## Fase 6 — Limpieza (`agent-skills:code-simplify`)
- [ ] 6.1 Pasada de simplificación sobre todo `src/` antes de cerrar.

## Fase 7 — Testing (`agent-skills:test` + `ecc:react-test`)
- [ ] 7.1 Tests de los componentes críticos listados en `SPEC.md` §5 (reduced-motion,
      fallback de poster, mailto, contenido accesible sin JS de animación).

## Fase 8 — Revisión final (`agent-skills:review`)
- [ ] 8.1 Revisión cinco ejes (correctness, readability, architecture, security,
      performance) sobre el sitio completo.

## Fase 9 — Ship (`agent-skills:ship`)
- [ ] 9.1 Checklist de deploy (build de producción, Lighthouse, verificación de
      `SPEC.md` §8 criterios globales).

---

**Estado actual:** Fases 0 y 1 listas para ejecutar. Fases 2-9 quedan planificadas
y en orden, pendientes de ejecución secuencial (no saltear pasos).
