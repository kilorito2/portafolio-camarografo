# SPEC — Portfolio Fotógrafo/Cineasta (ficticio)

## Supuestos (sin bloquear en preguntas — corregir si hace falta)
- Persona ficticia: **Emilia Duarte** — fotógrafa y cineasta. Copy en español rioplatense,
  tono editorial/íntimo, primera persona en el statement.
- Email de contacto placeholder: `hola@emiliaduarte.com` (mailto: simple, sin backend).
- El video ya presente en el repo (`1000140308.mp4`, 1280×720, 9.58s, h264) es el hero.
  Se sube a Cloudinary para generar variantes optimizadas (MP4 + WebM, poster).
- Imágenes de "Selected Work" y "Approach": placeholders generados/subidos vía Cloudinary
  (no hay fotos reales del fotógrafo ficticio todavía).

## 1. Objetivo
Landing de una sola página, 100% estática, que funcione como portfolio cinematográfico
para un fotógrafo/cineasta ficticio. Debe transmitir sensación editorial de alta gama
(referencia directa: pear.no) mediante tipografía, whitespace, animación on-scroll y un
video hero full-bleed. Sin backend, sin formularios con estado — el único punto de
contacto es un `mailto:`.

## 2. Comandos
- `npm run dev` — servidor de desarrollo (Vite)
- `npm run build` — build de producción (`tsc -b && vite build`)
- `npm run preview` — preview del build
- `npm run lint` — ESLint
- `npm run test` — Vitest (unit/component tests)
- `npm run test:ui` — Vitest en modo watch/UI (opcional, si se configura)

## 3. Estructura del proyecto
```
src/
  assets/            # imágenes/video locales solo si no van por Cloudinary
  components/
    layout/          # Nav, Footer
    hero/            # HeroVideo, ScrollCue, GrainOverlay
    sections/        # Statement, SelectedWork, Approach, Contact
    ui/              # primitives compartidos (SplitText, RevealOnScroll, etc.)
  hooks/             # useLenis, useReducedMotion, useSplitTextReveal, useParallax
  lib/               # constantes (copy, proyectos), cn() helper, gsap config
  styles/            # tailwind.css, fonts
  App.tsx
  main.tsx
public/
  poster de fallback del hero (si no se sirve 100% desde Cloudinary)
```

## 4. Estilo de código
- TypeScript estricto (`strict: true`), sin `any` salvo justificado.
- Componentes funcionales, sin clases. Un componente por archivo.
- Tailwind con tokens custom en `tailwind.config` (paleta, tipografía, spacing) —
  nada de clases de color arbitrarias sueltas repetidas (`text-[#...]` disperso).
- GSAP: contextos con `gsap.context()` + cleanup en `useEffect`; `ScrollTrigger` se
  registra una sola vez (helper central en `lib/gsap.ts`).
- Lenis: una sola instancia global (provider/hook), sincronizada con `ScrollTrigger`.
- Sin gradientes genéricos, sin componentes de UI kit por defecto (shadcn/MUI/etc.),
  sin sombras default de Tailwind sin ajustar.
- Nombres de archivo `PascalCase.tsx` para componentes, `camelCase.ts` para hooks/lib.

## 5. Estrategia de testing
- Vitest + React Testing Library.
- Foco en componentes críticos, no cobertura exhaustiva:
  - El sitio renderiza sin crashear con JS deshabilitado a nivel de contenido base
    (SSR/no-op check: componentes no dependen de GSAP para existir en el DOM).
  - `prefers-reduced-motion`: los hooks de animación no rompen el render ni dejan
    contenido invisible (opacity final debe resolver a 1, no quedar en 0 sin trigger).
  - `HeroVideo` cae a poster si el video no carga.
  - `Contact` renderiza un link `mailto:` válido con el email correcto.
  - `SplitText`/reveal: el texto completo está presente en el DOM (accesible a
    lectores de pantalla) independientemente del estado de animación.

## 6. Boundaries
**Siempre:**
- Mantener el sitio 100% estático, sin llamadas a backend propio.
- Respetar `prefers-reduced-motion` en toda animación GSAP/Lenis.
- Servir video/imágenes optimizados vía Cloudinary (no el archivo pesado crudo en el bundle).
- Mantener contraste AA para texto sobre el video/imágenes (overlay si hace falta).

**Preguntar antes:**
- Agregar dependencias fuera del stack definido (Vite/React/TS/Tailwind/GSAP/Lenis).
- Usar Three.js (solo si CSS/GSAP no alcanzan para la capa de profundidad del hero).
- Cualquier cambio que implique backend o persistencia.

**Nunca:**
- Gradientes genéricos tipo "purple-to-blue" ni UI kit default sin personalizar.
- Autoplay de audio.
- Mover/eliminar `1000140308.mp4` sin subir antes una copia a Cloudinary.
- Comprometer accesibilidad (motion sin reduced-motion guard, contraste insuficiente,
  imágenes sin alt).

## 7. Secciones — contenido y criterios de aceptación

**Orden de aparición en la página (decisión del usuario, post-lanzamiento inicial):**
Hero → Statement → Approach → Selected Work → Contact → Footer. Los números de
subsección de abajo (§7.1-§7.6) quedan en el orden original de esta spec por
estabilidad de referencia — no reflejan el orden real en pantalla.

### 7.1 Hero
**Contenido:** video full-bleed en loop (muted, autoplay, playsinline), overlay de grano
de film sutil (CSS/SVG noise, opacity baja, no debe pixelar el video), nombre
"Emilia Duarte" en serif editorial grande superpuesto, subtítulo corto ("Fotografía y
dirección de fotografía" o similar), scroll cue animado (línea con loop sutil).

**Intro anclada (decisión del usuario, post-lanzamiento inicial):** la sección se
ancla (`ScrollTrigger` `pin: true`) un tramo extra de scroll (`end: "+=100%"`, scrub
suave). El video sigue reproduciendo solo — no está atado al scroll. Mientras el
visitante scrollea dentro de ese tramo, el nombre (palabra por palabra, vía
`SplitText`) y el subtítulo van apareciendo; recién al completarse se libera el
scroll normal hacia Statement. Implementado en `useHeroIntro` (reemplaza al
`useScrollCue` original). Con `prefers-reduced-motion`, no hay pin ni scroll-jacking
de ningún tipo: nombre y subtítulo están visibles de entrada, como una sección normal.

**Aceptación:**
- [ ] Video ocupa 100vh/100vw, `object-fit: cover`, sin barras negras.
- [ ] Poster de fallback visible si el video no carga (`<video poster>`).
- [ ] Overlay de grano no debe verse como banda opaca; debe leer como textura.
- [ ] Nombre legible sobre cualquier frame del video (scrim de legibilidad: capa plana
      + gradiente concentrado detrás del bloque de texto, no gradiente decorativo).
- [ ] Scroll cue anima en loop sutil mientras el hero está anclado y desaparece.
- [ ] Con `prefers-reduced-motion: reduce`, no hay pin: nombre/subtítulo visibles de
      entrada, scroll cue sin loop infinito.
- [ ] Video pausa si el tab pierde visibilidad (Page Visibility API) — performance.

### 7.2 Statement / Intro
**Contenido:** párrafo corto (~2-3 líneas) en primera persona sobre la mirada del
fotógrafo — luz, intimidad, contemplación. Ej: *"Fotografío el instante antes de que
la luz se vaya. Cada encuadre es una espera — no busco el gesto perfecto, busco el
gesto verdadero."*

**Aceptación:**
- [ ] Texto se revela letra por letra (o palabra por palabra) al entrar en viewport
      (GSAP SplitText o alternativa custom).
- [ ] El texto completo está en el DOM desde el inicio (accesibilidad, SEO) —
      la animación es visual, no gate de contenido.
- [ ] Con JS deshabilitado o reduced-motion, el párrafo se ve completo y legible
      sin quedar en opacity 0.
- [ ] Trigger una sola vez (no re-anima en scroll up/down repetido) o comportamiento
      explícitamente decidido y consistente.

### 7.3 Selected Work
**Contenido:** grid editorial asimétrico de 4-6 proyectos placeholder. Cada item:
imagen (placeholder vía Cloudinary), título del proyecto, categoría/año.
Ej.: "Sombras Largas — Retrato, 2024", "Río Interior — Documental, 2023",
"Contraluz — Editorial, 2024", "Estado de Espera — Cortometraje, 2023".

**Aceptación:**
- [ ] Grid asimétrico (no todas las celdas del mismo tamaño) — layout tipo revista.
- [ ] Cada item revela on-scroll (fade+translate, stagger entre items).
- [ ] Imágenes con `alt` descriptivo.
- [ ] Hover/focus state intencional (no default de navegador) en desktop.
- [ ] Responsive: el grid colapsa a layout legible en mobile sin overflow horizontal.

### 7.4 Approach
**Contenido:** bloque de texto (proceso/filosofía de trabajo, ~1 párrafo) + imagen
placeholder con efecto parallax al hacer scroll.

**Aceptación:**
- [ ] Parallax implementado con GSAP ScrollTrigger (`scrub`), no CSS `background-attachment: fixed`.
- [ ] Con `prefers-reduced-motion: reduce`, el parallax se desactiva (imagen estática,
      sin salto ni desincronía).
- [ ] Imagen no se corta de forma que pierda el foco visual en ningún breakpoint.

### 7.5 Contact
**Contenido:** CTA grande ("Trabajemos juntos" o similar) + link `mailto:hola@emiliaduarte.com`.

**Aceptación:**
- [ ] Link `mailto:` funcional, con `aria-label` claro.
- [ ] CTA tipográficamente grande, consistente con la paleta/serif editorial.
- [ ] Reveal on-scroll consistente con el resto del sitio (no un patrón nuevo).

### 7.6 Footer
**Contenido:** minimalista — nombre, año, 1-2 links sociales placeholder (Instagram/Vimeo),
"vuelta arriba" opcional.

**Aceptación:**
- [ ] No compite visualmente con el resto del sitio (bajo contraste intencional, no ilegible).
- [ ] Links con `target="_blank" rel="noopener noreferrer"` si son externos.

## 8. Criterios de aceptación globales
- [ ] Lighthouse Performance ≥ 85 en mobile (video optimizado vía Cloudinary,
      no el archivo crudo de 2.4MB sirviendo directo).
- [ ] Sin errores de consola en dev ni build.
- [ ] `npm run build` pasa sin errores de TypeScript.
- [ ] Todo el sitio navegable por teclado (foco visible en CTA y links).
- [ ] `prefers-reduced-motion: reduce` respetado en TODAS las animaciones (hero cue,
      split-text, grid reveal, parallax).
- [ ] Sin gradientes genéricos ni componentes de librería UI default visibles.
- [ ] Responsive funcional en 375px, 768px, 1440px como mínimo.
