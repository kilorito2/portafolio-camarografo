/**
 * URLs optimizadas servidas desde Cloudinary (cloud: tzfvhzgb).
 * Todo el video/imágenes del sitio se consume desde acá — ningún componente
 * debe hardcodear una URL de Cloudinary suelta (ver SPEC.md §4 y §6).
 */

const CLOUDINARY_BASE = "https://res.cloudinary.com/tzfvhzgb"
const HERO_VIDEO_PATH = `${CLOUDINARY_BASE}/video/upload`
const HERO_VERSION = "v1789683226"
const HERO_PUBLIC_ID = "portfolio/hero/emilia-duarte-hero"

export const heroVideo = {
  mp4: `${HERO_VIDEO_PATH}/q_auto,f_mp4/${HERO_VERSION}/${HERO_PUBLIC_ID}.mp4`,
  webm: `${HERO_VIDEO_PATH}/q_auto,f_webm/${HERO_VERSION}/${HERO_PUBLIC_ID}.webm`,
  mp4Mobile: `${HERO_VIDEO_PATH}/w_750,c_scale,q_auto,f_mp4/${HERO_VERSION}/${HERO_PUBLIC_ID}.mp4`,
  webmMobile: `${HERO_VIDEO_PATH}/w_750,c_scale,q_auto,f_webm/${HERO_VERSION}/${HERO_PUBLIC_ID}.webm`,
  poster: `${HERO_VIDEO_PATH}/so_0,q_auto,f_jpg/${HERO_VERSION}/${HERO_PUBLIC_ID}.jpg`,
}

/**
 * Placeholders de "Selected Work" y "Approach": frames extraídos del propio
 * video hero (distinto timestamp/recorte cada uno) — no hay cuota de
 * generación de imágenes IA disponible en el plan Cloudinary actual.
 * Reemplazar por fotos reales del fotógrafo cuando estén disponibles.
 */
const frame = (transform: string) =>
  `${HERO_VIDEO_PATH}/${transform}/${HERO_VERSION}/${HERO_PUBLIC_ID}.jpg`

export interface WorkProject {
  slug: string
  title: string
  category: string
  year: number
  image: { url: string; alt: string }
}

export const workProjects: WorkProject[] = [
  {
    slug: "sombras-largas",
    title: "Sombras Largas",
    category: "Retrato",
    year: 2024,
    image: {
      url: frame("c_fill,f_jpg,g_auto,h_1200,q_auto,so_1,w_900"),
      alt: "Retrato a contraluz en golden hour, sombras largas sobre el encuadre",
    },
  },
  {
    slug: "rio-interior",
    title: "Río Interior",
    category: "Documental",
    year: 2023,
    image: {
      url: frame("c_fill,f_jpg,g_auto,h_900,q_auto,so_3,w_1200"),
      alt: "Escena documental en luz cálida, mood contemplativo",
    },
  },
  {
    slug: "contraluz",
    title: "Contraluz",
    category: "Editorial",
    year: 2024,
    image: {
      url: frame("c_fill,f_jpg,g_auto,h_1200,q_auto,so_5,w_900"),
      alt: "Retrato editorial a contraluz, tonos dorados",
    },
  },
  {
    slug: "estado-de-espera",
    title: "Estado de Espera",
    category: "Cortometraje",
    year: 2023,
    image: {
      url: frame("f_jpg,q_auto,so_7"),
      alt: "Fotograma de cortometraje, luz de golden hour entrando por una ventana",
    },
  },
  {
    slug: "polvo-de-sol",
    title: "Polvo de Sol",
    category: "Editorial",
    year: 2022,
    image: {
      url: frame("c_fill,f_jpg,g_auto,h_900,q_auto,so_8.5,w_1200"),
      alt: "Editorial de luz cálida y polvo suspendido en el aire",
    },
  },
]

export const approachImage = {
  url: frame("c_fill,f_jpg,g_auto,h_900,q_auto,so_2,w_1200"),
  alt: "Emilia Duarte en proceso de trabajo, cámara en mano bajo luz cálida",
}
