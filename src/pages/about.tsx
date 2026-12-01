import { createRoot } from "react-dom/client"
import "../styles.css"
import { Header } from "../components/Header"
import { AboutHero } from "../components/AboutHero"
import { PlanePath } from "../components/PlanePath"
import { ABOUT } from "../data"

function AboutPage() {
  return (
    <>
      <Header page="about" root="../" />
      <main>
        <div className="about">
          <AboutHero />
          <div className="journey">
            <PlanePath label={ABOUT.planeLabel} topZone={window.innerWidth < 810 ? 180 : 190} />
            <section className="research" id="research">
              <h2>Research Experience</h2>
              {ABOUT.research.map((r) => (
                <div key={r.org} className="research__item">
                  <h3>{r.org}</h3>
                  <p className="meta">{r.meta}</p>
                  <p className="desc">{r.desc}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById("root")!).render(<AboutPage />)
