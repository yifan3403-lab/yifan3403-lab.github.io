import { openCv } from "./CvViewer"
import { useEffect, useRef, useState } from "react"
import { ABOUT, SITE } from "../data"
import { Lanyard } from "./Lanyard"
import { prefersReducedMotion } from "../motion"
import photo from "../assets/about-photo.jpg"

function Greeting({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion() || words.length < 2) return
    const t = setInterval(() => setI((p) => (p + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [words.length])
  const prev = (i - 1 + words.length) % words.length
  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span className="greeting" aria-hidden="true">
        {words.map((w) => <span key={"s" + w} className="is-sizer">{w}</span>)}
        {words.map((w, k) => <span key={w} className={k === i ? "" : k === prev ? "is-prev" : "is-next"}>{w}</span>)}
      </span>
    </>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
)

export function AboutHero() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < 720))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <section ref={rootRef} className="hero">
      <div className="hero__text">
        {ABOUT.badge && <span className="badge"><span className="badge__dot" aria-hidden="true" />{ABOUT.badge}</span>}
        <h1 className="hero__title"><Greeting words={ABOUT.greetings} /><br />I’m {SITE.name}</h1>
        <p className="hero__role">{ABOUT.role}</p>
        {ABOUT.paragraphs.map((p) => <p key={p} className="hero__p">{p}</p>)}
        <div className="hero__actions">
          {SITE.resumeUrl && <a className="btn btn--ghost" href={SITE.resumeUrl} onClick={openCv}>View CV</a>}
          <a className="btn btn--primary" href={"mailto:" + SITE.email}><span className="btn__dot"><Arrow /></span>Let’s connect</a>
        </div>
      </div>
      <Lanyard photo={photo} alt={ABOUT.photoAlt} narrow={narrow} />
    </section>
  )
}
