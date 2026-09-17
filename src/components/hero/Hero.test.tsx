import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { heroVideo } from "../../lib/assets"
import { Hero } from "./Hero"

describe("Hero", () => {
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
})
