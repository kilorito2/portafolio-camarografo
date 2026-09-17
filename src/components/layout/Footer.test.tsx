import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Footer } from "./Footer"

describe("Footer", () => {
  it("opens external social links safely (target=_blank always paired with rel=noopener noreferrer)", () => {
    render(<Footer />)

    const instagram = screen.getByRole("link", { name: "Instagram" })
    const vimeo = screen.getByRole("link", { name: "Vimeo" })

    for (const link of [instagram, vimeo]) {
      expect(link).toHaveAttribute("target", "_blank")
      expect(link).toHaveAttribute("rel", "noopener noreferrer")
    }
  })
})
