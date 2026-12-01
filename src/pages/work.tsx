import { createRoot } from "react-dom/client"
import "../styles.css"
import { Header } from "../components/Header"
import { FlyingPlane } from "../components/FlyingPlane"
import { RadialGallery } from "../components/RadialGallery"
import { PROJECTS, WORK } from "../data"

function WorkPage() {
  return (
    <>
      <Header page="work" root="./" />
      <main>
        <section className="work-intro">
          <h1 className="page-title">{WORK.headline}</h1>
          <p className="muted">{WORK.subline}</p>
          <FlyingPlane label={WORK.planeLabel} />
        </section>
        <RadialGallery items={PROJECTS} />
      </main>
    </>
  )
}

createRoot(document.getElementById("root")!).render(<WorkPage />)
