import { Footer } from "./components/layout/Footer"
import { Nav } from "./components/layout/Nav"
import { useLenis } from "./hooks/useLenis"

function App() {
  useLenis()

  return (
    <>
      <Nav />
      <main className="flex min-h-screen items-center justify-center bg-ink pt-16 text-cream">
        <p className="font-serif text-caption tracking-[0.14em] uppercase">
          Secciones en construcción — Fase 5
        </p>
      </main>
      <Footer />
    </>
  )
}

export default App
