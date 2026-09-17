import { Footer } from "./components/layout/Footer"
import { Nav } from "./components/layout/Nav"
import { Hero } from "./components/hero/Hero"
import { Approach } from "./components/sections/Approach"
import { Contact } from "./components/sections/Contact"
import { SelectedWork } from "./components/sections/SelectedWork"
import { Statement } from "./components/sections/Statement"
import { useLenis } from "./hooks/useLenis"

function App() {
  useLenis()

  return (
    <>
      <Nav />
      <main className="bg-ink">
        <Hero />
        <Statement />
        <SelectedWork />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
