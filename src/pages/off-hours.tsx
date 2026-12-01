import { useState } from "react"
import { createRoot } from "react-dom/client"
import "../styles.css"
import { Header } from "../components/Header"
import { DiaryLookbook, type FolderSheet } from "../components/ui/diary-lookbook"
import { OFF_HOURS } from "../data"
import clarinet from "../assets/off-sheet-clarinet.jpg"
import orchestra from "../assets/off-sheet-orchestra.jpg"
import board from "../assets/off-sheet-board.jpg"
import selfie from "../assets/off-sheet-selfie.jpg"

const SHEETS: FolderSheet[] = [
  { image: clarinet, alt: "Adriana in a red dress holding her clarinet on stage, between the horn and trumpet players.", code: "Music 01", title: "Clarinet", detail: "On stage" },
  { image: orchestra, alt: "A symphony orchestra performing on a concert hall stage, with the conductor at the podium.", code: "Music 02", title: "The orchestra", detail: "15+ years" },
  { image: board, alt: "Adriana in snow gear and a helmet, sitting on a snow sculpture with her snowboard under a blue sky.", code: "Winter 01", title: "Snow day", detail: "A new mountain each year" },
  { image: selfie, alt: "Adriana on a ski slope in a helmet and goggles.", code: "Winter 02", title: "On the slope", detail: "Most free" },
]

function OffHoursPage() {
  const { music, sports, folder } = OFF_HOURS
  // the text belongs to the diary: it only appears once the diary is open
  const [open, setOpen] = useState(false)
  return (
    <>
      <Header page="off" root="../" />
      <main>
        <div className="off">
          <header className="off__intro">
            <h1 className="page-title">Off Hours</h1>
            <p>{OFF_HOURS.intro}</p>
          </header>
          <div className="off__stage">
            <DiaryLookbook {...folder} sheets={SHEETS} height="var(--off-stage-h)" onOpenChange={setOpen} />
          </div>
          {open && (
            <div className="off__cols" aria-live="polite">
              {[music, sports].map((b) => (
                <section key={b.title} className="off__text" aria-label={b.title}>
                  <h2>{b.title}</h2>
                  {b.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById("root")!).render(<OffHoursPage />)
