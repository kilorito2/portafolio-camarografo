import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Contact } from "./Contact"

describe("Contact", () => {
  it("renders a working mailto link with a clear accessible label", () => {
    render(<Contact />)

    const link = screen.getByRole("link", { name: /escribir a emilia duarte/i })
    expect(link).toHaveAttribute("href", "mailto:hola@emiliaduarte.com")
  })
})
