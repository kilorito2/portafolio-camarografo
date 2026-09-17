import { render } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { setPrefersReducedMotion } from "../../test/mockReducedMotion"
import { Approach } from "./Approach"

describe("Approach", () => {
  afterEach(() => setPrefersReducedMotion(false))

  it("with prefers-reduced-motion, the parallax image gets no transform (static, no jump)", () => {
    setPrefersReducedMotion(true)
    render(<Approach />)

    // useParallax es un camino de código distinto a useStaggerReveal: nunca
    // toca opacity, solo aplica (o no) un transform `y`. SPEC.md §7.4 exige
    // que quede completamente estática, no solo "menos animada".
    const image = document.querySelector("img")
    expect(image?.style.transform).toBe("")
  })
})
