import { useEffect, useRef } from "react"
import { SITE } from "../data"
import page1 from "../assets/cv-page-1.png"
import page2 from "../assets/cv-page-2.png"

const PAGES = [page1, page2]
const EVENT = "open-cv"

/** Click handler for any CV link: shows the in-page viewer instead of leaving the site. */
export function openCv(e: React.MouseEvent) {
  e.preventDefault()
  window.dispatchEvent(new Event(EVENT))
}

/** The CV as page images in a dialog, so it opens everywhere (including inside previews that block PDFs). */
export function CvViewer() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const open = () => ref.current?.showModal()
    window.addEventListener(EVENT, open)
    return () => window.removeEventListener(EVENT, open)
  }, [])
  const close = () => ref.current?.close()
  return (
    <dialog ref={ref} className="cv" aria-label="Resume" onClick={(e) => { if (e.target === ref.current) close() }}>
      <div className="cv__bar">
        <span className="cv__title">Resume</span>
        <a className="btn btn--ghost cv__btn" href={SITE.resumeUrl} download="Adriana_Wang_Resume.pdf">Download PDF</a>
        <button className="cv__close" type="button" onClick={close} aria-label="Close">×</button>
      </div>
      <div className="cv__pages">
        {PAGES.map((src, i) => <img key={src} src={src} alt={`Resume page ${i + 1} of ${PAGES.length}`} />)}
      </div>
    </dialog>
  )
}
