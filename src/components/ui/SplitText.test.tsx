import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { SplitText } from "./SplitText"

describe("SplitText", () => {
  const text = "Fotografío el instante antes de que la luz se vaya."

  it("exposes the full sentence as a single accessible name, not word by word", () => {
    render(<SplitText text={text} />)
    // getByText no sirve acá: el texto está partido en spans hijos, no es
    // el textContent directo de un único nodo. Se verifica el atributo.
    expect(document.querySelector("[aria-label]")).toHaveAttribute("aria-label", text)
  })

  it("hides the individual word spans from assistive tech", () => {
    render(<SplitText text={text} />)
    const words = document.querySelectorAll(".split-text-word")
    expect(words.length).toBe(text.split(" ").length)
    words.forEach((word) => expect(word).toHaveAttribute("aria-hidden", "true"))
  })

  it("keeps the complete text content in the DOM regardless of animation state", () => {
    render(<SplitText text={text} />)
    // Reconstruye el texto visible concatenando los spans, tal como lo vería
    // un usuario sin CSS/JS — nunca debe faltar una palabra.
    const container = document.querySelector("[aria-label]")
    expect(container?.textContent?.replace(/\s+/g, " ").trim()).toBe(text)
  })
})
