import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { SplitText } from "./SplitText"

describe("SplitText", () => {
  const text = "Fotografío el instante antes de que la luz se vaya."

  it("keeps the full sentence as real, accessible text (not an aria-label on a bare <p>)", () => {
    render(<SplitText text={text} />)
    // aria-label en un <p> sin rol explícito es un atributo prohibido por
    // spec (aria-prohibited-attr) — el texto real tiene que ser un nodo.
    expect(document.querySelector(".sr-only")?.textContent).toBe(text)
  })

  it("hides the decorative word spans from assistive tech", () => {
    render(<SplitText text={text} />)
    const wrapper = document.querySelector('[aria-hidden="true"]')
    const words = wrapper?.querySelectorAll(".split-text-word")
    expect(words?.length).toBe(text.split(" ").length)
  })

  it("keeps the complete text content in the DOM regardless of animation state", () => {
    render(<SplitText text={text} />)
    const wrapper = document.querySelector('[aria-hidden="true"]')
    expect(wrapper?.textContent?.replace(/\s+/g, " ").trim()).toBe(text)
  })
})
