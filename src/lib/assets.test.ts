import { describe, expect, it } from "vitest"
import { workProjects } from "./assets"

describe("workProjects", () => {
  it("gives every project a descriptive alt text (SPEC.md §7.3)", () => {
    workProjects.forEach((project) => {
      expect(project.image.alt.trim().length).toBeGreaterThan(10)
    })
  })

  it("has a unique slug per project", () => {
    const slugs = workProjects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it("has a plausible year for every project", () => {
    const currentYear = new Date().getFullYear()
    workProjects.forEach((project) => {
      expect(project.year).toBeGreaterThan(2000)
      expect(project.year).toBeLessThanOrEqual(currentYear)
    })
  })
})
