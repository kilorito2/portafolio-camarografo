# Emilia Duarte · Foto & Cine

Portafolio conceptual de una sola página para **Emilia Duarte, una fotógrafa y cineasta ficticia**. Es un proyecto de práctica: la persona no existe y el contacto es un `mailto:` de ejemplo.

**Demo:** https://portafolio-camarografo.vercel.app

## Qué tiene

- **Intro con scroll fijado:** el video del hero se reproduce mientras bajás y el texto se revela por partes.
- **Galería de trabajos** con animaciones de entrada hechas con GSAP y ScrollTrigger.
- **Scroll suave** con Lenis, sincronizado con ScrollTrigger (una sola instancia global).
- **Video e imágenes optimizados** con Cloudinary (MP4 + WebM y poster), no el archivo crudo en el bundle.
- **Accesible:** todas las animaciones respetan `prefers-reduced-motion` y nunca dejan contenido invisible; el texto animado está completo en el DOM para lectores de pantalla.
- 100 % estático: sin backend ni formularios con estado.

## Stack

React 18 · TypeScript (strict) · Vite · Tailwind CSS · GSAP · Lenis · Vitest + Testing Library · oxlint

## Tests

19 tests de componentes y hooks (Vitest + React Testing Library). Cubren lo que puede romper el sitio:

- que renderice sin depender de GSAP para que el contenido exista en el DOM;
- que con `prefers-reduced-motion` nada quede con opacidad 0;
- que el hero caiga al poster si el video no carga;
- que el contacto tenga un `mailto:` válido;
- que el video del hero se pause cuando no está a la vista.

## Correrlo

```powershell
npm ci
npm run dev       # servidor de desarrollo
npm test          # tests
npm run build     # build de producción
npm run lint      # oxlint
```

## Documentación

La especificación completa (objetivo, estructura, estilo de código, criterios de aceptación por sección) está en [`SPEC.md`](SPEC.md).
