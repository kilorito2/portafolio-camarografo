import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { workProjects } from "../../lib/assets"
import { SelectedWork } from "./SelectedWork"

describe("SelectedWork", () => {
  it("renders exactly one article per project, each with its own title and image alt", () => {
    render(<SelectedWork />)

    const articles = screen.getAllByRole("article")
    expect(articles).toHaveLength(workProjects.length)

    workProjects.forEach((project) => {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument()
      expect(screen.getByAltText(project.image.alt)).toBeInTheDocument()
    })
  })

  it("gives every rendered item a non-empty grid layout class (LAYOUT_BY_SLUG never silently produces nothing)", () => {
    render(<SelectedWork />)

    screen.getAllByRole("article").forEach((article) => {
      expect(article.className).toMatch(/md:col-span-\d/)
    })
  })
})
