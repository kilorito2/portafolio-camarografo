import "@testing-library/jest-dom/vitest"

// jsdom no implementa matchMedia. motion-config.ts y useReducedMotion.ts lo
// llaman en cada render — sin este mock, cualquier test que monte un
// componente con motion crashea con "matchMedia is not a function".
// Default: prefers-reduced-motion NO matchea (comportamiento "normal").
// Los tests que necesiten simular reduced-motion lo pisan puntualmente.
// GSAP/ScrollTrigger usan ResizeObserver, tampoco implementado en jsdom.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver ??= ResizeObserverStub

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
})
