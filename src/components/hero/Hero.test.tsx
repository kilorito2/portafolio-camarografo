import { render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { heroVideo } from "../../lib/assets"
import { setPrefersReducedMotion } from "../../test/mockReducedMotion"
import { Hero } from "./Hero"

// Con motion normal, useHeroIntro ancla la sección (ScrollTrigger pin:
// true) — GSAP reestructura el DOM (pin-spacer) de una forma que jsdom/
// React no reconcilian bien al desmontar entre tests. Estos asserts son
// sobre markup/contenido estático, no sobre el pin en sí (eso se verifica
// en browser real), así que se renderiza con reduced-motion para que el
// timeline ni se cree.
describe("Hero", () => {
  beforeEach(() => setPrefersReducedMotion(true))
  afterEach(() => setPrefersReducedMotion(false))

  it("renders the name and falls back to a poster image if the video doesn't load", () => {
    render(<Hero />)

    expect(screen.getByRole("heading", { level: 1, name: "Emilia Duarte" })).toBeInTheDocument()

    const video = document.querySelector<HTMLVideoElement>("video")
    expect(video).toHaveAttribute("poster", heroVideo.poster)
    expect(video).toHaveAttribute("autoplay")
    expect(video).toHaveAttribute("loop")
    // React setea `muted` como propiedad DOM al montar, no como atributo
    // HTML (necesario para que las políticas de autoplay lo respeten).
    expect(video?.muted).toBe(true)
  })

  it("marks the decorative video as aria-hidden so screen readers skip it", () => {
    render(<Hero />)
    expect(document.querySelector("video")).toHaveAttribute("aria-hidden", "true")
  })

  it("with prefers-reduced-motion, the name and subtitle are visible immediately (no pin, no hidden text)", () => {
    render(<Hero />)

    const word = document.querySelector<HTMLElement>(".split-text-word")
    expect(word).toBeVisible()
    expect(word!.style.opacity).not.toBe("0")
  })
})
