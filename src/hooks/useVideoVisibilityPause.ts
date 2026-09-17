import { useEffect, type RefObject } from "react"

/**
 * Pausa el video del hero cuando el tab pierde visibilidad y lo retoma al
 * volver — ahorra CPU/batería en tabs en background (SPEC.md §7.1).
 * No usa GSAP: es Page Visibility API nativa.
 */
export function useVideoVisibilityPause(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause()
      } else {
        void video.play().catch(() => {
          // Autoplay puede rechazarse si el usuario nunca interactuó con la
          // página; no es un error a reportar, el poster queda visible.
        })
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => document.removeEventListener("visibilitychange", onVisibilityChange)
  }, [videoRef])
}
