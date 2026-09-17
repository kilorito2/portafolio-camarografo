import { renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useVideoVisibilityPause } from "./useVideoVisibilityPause"

describe("useVideoVisibilityPause", () => {
  let video: HTMLVideoElement
  let pauseSpy: ReturnType<typeof vi.spyOn>
  let playSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    video = document.createElement("video")
    document.body.appendChild(video)
    // jsdom no implementa play()/pause() de verdad (tira "Not implemented"
    // si se llaman sin stub) — se reemplazan por espías no-op.
    pauseSpy = vi.spyOn(video, "pause").mockImplementation(() => {})
    playSpy = vi.spyOn(video, "play").mockResolvedValue(undefined)
  })

  afterEach(() => {
    video.remove()
    Object.defineProperty(document, "hidden", { value: false, configurable: true })
  })

  function setHidden(hidden: boolean) {
    Object.defineProperty(document, "hidden", { value: hidden, configurable: true })
    document.dispatchEvent(new Event("visibilitychange"))
  }

  it("pauses the video when the tab becomes hidden", () => {
    renderHook(() => useVideoVisibilityPause({ current: video }))

    setHidden(true)

    expect(pauseSpy).toHaveBeenCalledOnce()
    expect(playSpy).not.toHaveBeenCalled()
  })

  it("resumes the video when the tab becomes visible again", () => {
    renderHook(() => useVideoVisibilityPause({ current: video }))

    setHidden(true)
    setHidden(false)

    expect(playSpy).toHaveBeenCalledOnce()
  })

  it("removes the visibilitychange listener on unmount", () => {
    const { unmount } = renderHook(() => useVideoVisibilityPause({ current: video }))
    unmount()

    setHidden(true)

    expect(pauseSpy).not.toHaveBeenCalled()
  })
})
