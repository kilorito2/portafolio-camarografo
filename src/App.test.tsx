import { render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import App from "./App"
import { setPrefersReducedMotion } from "./test/mockReducedMotion"

describe("App", () => {
  afterEach(() => setPrefersReducedMotion(false))

  it("renders the whole page without crashing", () => {
    render(<App />)
    expect(screen.getByRole("heading", { level: 1, name: "Emilia Duarte" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Selected Work" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Approach" })).toBeInTheDocument()
  })

  it("with prefers-reduced-motion, never leaves content at opacity 0 with no trigger to reveal it", () => {
    setPrefersReducedMotion(true)
    render(<App />)

    // El span de palabra es aria-hidden por diseño (el texto accesible vive
    // en el aria-label del contenedor) — no hay query por rol posible ahí.
    const word = document.querySelector<HTMLElement>(".split-text-word")
    // El item del grid sí es contenido real: <article>, query por rol.
    const [workItem] = screen.getAllByRole("article")

    // toBeVisible() ya verifica que no haya opacity:0/display:none/etc.
    // inline; además confirmamos explícitamente que GSAP nunca escribió
    // opacity:0 en el style (lo único que useStaggerReveal podría dejar
    // pegado si el guard de reduced-motion fallara).
    expect(word).toBeVisible()
    expect(workItem).toBeVisible()
    expect(word!.style.opacity).not.toBe("0")
    expect((workItem as HTMLElement).style.opacity).not.toBe("0")
  })
})
