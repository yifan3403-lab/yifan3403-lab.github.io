import { createRoot } from "react-dom/client"
import { useEffect, useRef, useState } from "react"
import "@fontsource/young-serif/400.css"
import "../styles.css"
import { Header } from "../components/Header"
import { WEILAN as W } from "../case-weilan"

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
)


/** Inline emphasis in copy: {u|…} underline, {w|…} wavy underline, {m|…} marker. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\{[uwm]\|[^}]+\})/g)
  return <>{parts.map((part, i) => {
    const m = part.match(/^\{([uwm])\|([^}]+)\}$/)
    if (!m) return part
    if (m[1] === "w") return <span key={i} className="hl">{m[2]}</span>
    const cls = m[1] === "u" ? "em-u" : "em-m"
    return <span key={i} className={cls}>{m[2]}</span>
  })}</>
}

/** A small medal, drawn for this page (not an official award logo). */
function Medal({ tier }: { tier: string }) {
  const c = tier === "gold" ? ["#E9C35B", "#B8892A"] : ["#D9DEE4", "#8C96A2"]
  const leaf = (r: number, s: number) => <ellipse cx="0" cy="-23" rx="3.4" ry="7" transform={`rotate(${r}) scale(${s},1)`} />
  return (
    <svg className="medal" viewBox="-32 -32 64 64" aria-hidden="true">
      <g fill={c[1]} opacity="0.9">
        {[-150, -125, -100, -75, -50].map((r) => <g key={r}>{leaf(r, 1)}</g>)}
        {[150, 125, 100, 75, 50].map((r) => <g key={r}>{leaf(r, 1)}</g>)}
      </g>
      <circle r="15" fill={c[0]} stroke={c[1]} strokeWidth="2" />
      <path d="M0 -8 L2.4 -2.5 8.2 -2.3 3.6 1.4 5.2 7 0 3.8 -5.2 7 -3.6 1.4 -8.2 -2.3 -2.4 -2.5Z" fill="#fff" opacity="0.95" />
    </svg>
  )
}

/** "Skip to solution": the button fills with colour, then scrolls. */
function SkipButton({ to, children }: { to: string; children: React.ReactNode }) {
  const [loading, setLoading] = useState(false)
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(to)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) { el.scrollIntoView(); history.replaceState(null, "", `#${to}`); return }
    if (loading) return
    setLoading(true)
    window.setTimeout(() => {
      // Load the images above the target first, so the page doesn't grow mid-scroll.
      document.querySelectorAll<HTMLImageElement>("img[loading=lazy]").forEach((img) => {
        if (img.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) img.loading = "eager"
      })
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      history.replaceState(null, "", `#${to}`)
      let tries = 0
      const settle = () => {
        const top = el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop || "0")
        if (Math.abs(top) > 4 && tries++ < 4) { el.scrollIntoView({ behavior: "smooth", block: "start" }); window.setTimeout(settle, 700) }
        else setLoading(false)
      }
      window.setTimeout(settle, 900)
    }, 750)
  }
  return (
    <a className={"btn btn--ghost skip" + (loading ? " is-loading" : "")} href={`#${to}`} onClick={go} aria-busy={loading || undefined}>
      <span className="skip__fill" aria-hidden="true" />
      <span className="skip__label">{children}</span>
    </a>
  )
}

/** Dot-grid panel: dots near the pointer light up, and highlights fill in once the panel is in view. */
function HeroHighlight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.45 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} className={"hh" + (shown ? " is-shown" : "")} onMouseMove={move}>
      <div className="hh__dots" aria-hidden="true" />
      <div className="hh__glow" aria-hidden="true" />
      <div className="hh__body">{children}</div>
    </div>
  )
}

const navLabel = (id: string) => W.nav.find(([k]) => k === id)?.[1] ?? ""

/** A chapter: a quiet label that matches the side nav, then a statement heading. */
function Chapter({ id, heading, children, label = true }: { id: string; heading?: string; children: React.ReactNode; label?: boolean }) {
  return (
    <section className="ch" id={id} aria-labelledby={heading ? `${id}-h` : undefined} aria-label={heading ? undefined : navLabel(id)}>
      {label && navLabel(id) !== heading && <p className="ch__label" aria-hidden="true">{navLabel(id)}</p>}
      {heading && <h2 className="ch__h" id={`${id}-h`}>{heading}</h2>}
      {children}
    </section>
  )
}

function Img({ src, alt, className, caption }: { src: string; alt: string; className?: string; caption?: string }) {
  return (
    <figure className={"fig " + (className ?? "")}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Paras({ items }: { items: string[] }) {
  return <>{items.map((t) => <p key={t}>{t}</p>)}</>
}

/** Side nav that follows the reader through the chapters. */
function SideNav() {
  const [active, setActive] = useState(W.nav[0][0])
  useEffect(() => {
    const ids = W.nav.map(([id]) => id)
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.3
      let cur = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = ids[ids.length - 1]
      setActive(cur)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
  }, [])
  return (
    <nav className="toc" aria-label="On this page">
      <ol>
        {W.nav.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a></li>
        ))}
      </ol>
    </nav>
  )
}

/** The one interactive moment: pick a feeling and see the screen children see. */
function PickAFeeling() {
  const [i, setI] = useState(0)
  const s = W.tryIt.states[i]
  return (
    <div className="try">
      <div className="try__screen">
        {W.tryIt.states.map((st, k) => (
          <img key={st.key} src={st.src} alt={k === i ? st.alt : ""} aria-hidden={k === i ? undefined : true}
            className={k === i ? "is-on" : undefined} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="try__ctl">
        <h3 className="try__h">{W.tryIt.heading}</h3>
        <p className="try__intro">{W.tryIt.intro}</p>
        <div className="try__chips" role="group" aria-label="Choose a feeling">
          {W.tryIt.states.map((st, k) => (
            <button key={st.key} type="button" className="chipbtn" aria-pressed={k === i} onClick={() => setI(k)}>{st.label}</button>
          ))}
        </div>
        <div className="try__out" aria-live="polite">
          <p className="try__role">{s.role}</p>
          <p className="try__note">{s.note}</p>
        </div>
      </div>
    </div>
  )
}

/** Step 4 visual: a printed list, drawn rather than photographed. */
function Receipt() {
  return (
    <div className="receipt" aria-hidden="true">
      <p className="receipt__t">Reading list</p>
      <span /><span /><span className="s" />
      <span /><span className="s" />
      <span /><span /><span className="s" />
    </div>
  )
}

function WeilanPage() {
  const [, , , take] = W.how.steps
  return (
    <>
      <Header page="work" root="../" />
      <main>
        <article className="case">
          <header className="case__hero">
            <div className="case__intro">
              <h1 className="case__title">{W.title}</h1>
              <p className="case__lede">{W.lede}</p>
              <dl className="case__meta">
                {W.meta.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="case__row">
                <ul className="chips" aria-label="Tags">{W.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <SkipButton to="idea">Skip to solution</SkipButton>
              </div>
            </div>
            <img className="case__cover" src={W.hero.src} alt={W.hero.alt} width={1448} height={1449} />
          </header>

          <ul className="awards" aria-label="Awards">
            {W.awards.map((a) => (
              <li key={a.name}>
                <Medal tier={a.tier} />
                <div><p className="awards__name">{a.name}</p><p className="awards__detail">{a.detail}</p></div>
              </li>
            ))}
          </ul>

          <div className="case__layout">
            <SideNav />
            <div className="case__main">

              <Chapter id="overview" label={false}>
                <div className="overview">
                  <div>
                    <h2 className="ch__h ch__h--sm">{W.what.heading}</h2>
                    <Paras items={W.what.paragraphs} />
                  </div>
                  <div>
                    <h2 className="ch__h ch__h--sm">{W.role.heading}</h2>
                    <Paras items={W.role.paragraphs} />
                  </div>
                </div>
              </Chapter>

              <Chapter id="problem" heading={W.problem.heading}>
                <div className="prose"><Paras items={W.problem.paragraphs} /></div>
              </Chapter>

              <Chapter id="research" heading={W.found.heading}>
                <div className="prose"><p><Rich text={W.found.intro} /></p></div>
                <h3 className="subhead">{W.found.subhead}</h3>
                <ul className="finds">
                  {W.found.finds.map(([h, p]) => (
                    <li key={h}><h4>{h}</h4><p>{p}</p></li>
                  ))}
                </ul>
              </Chapter>

              <Chapter id="question">
                <HeroHighlight>
                  <p className="statement"><Rich text={W.question.question} /></p>
                </HeroHighlight>
              </Chapter>

              <Chapter id="inspiration" heading={W.origin.heading}>
                <div className="prose"><p><Rich text={W.origin.intro} /></p></div>
                <div className="lessons" role="table" aria-label="From learning to what if">
                  <div className="lessons__head" role="row">
                    <span role="columnheader">{W.origin.colLearning}</span><span aria-hidden="true" /><span role="columnheader">{W.origin.colWhatIf}</span>
                  </div>
                  {W.origin.rows.map(([l, lead, rest]) => (
                    <div className="lessons__row" role="row" key={lead}>
                      <p className="lessons__l" role="cell">{l}</p>
                      <svg className="lessons__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <p className="lessons__w" role="cell"><strong>{lead}.</strong> {rest}</p>
                    </div>
                  ))}
                </div>
                <div className="path">
                  <p className="path__text">{W.origin.pathText}</p>
                  <img src={W.origin.path.src} alt={W.origin.path.alt} loading="lazy" decoding="async" />
                </div>
              </Chapter>

              <Chapter id="idea" heading={W.idea.heading}>
                <Img className="fig--bleed" src={W.idea.banner.src} alt={W.idea.banner.alt} />
                <div className="prose"><p>{W.idea.intro}</p></div>
                <div className="roles">
                  {W.idea.roles.map((r) => (
                    <div key={r.label} className="role">
                      <img src={r.src} alt={r.alt} loading="lazy" decoding="async" />
                      <h3>{r.label}</h3>
                      <p className="role__purpose">{r.purpose}</p>
                      <p>{r.text}</p>
                    </div>
                  ))}
                </div>
                <div className="feelings">
                  <div className="feelings__intro">
                    <h3>{W.idea.feelingsHeading}</h3>
                    <p>{W.idea.feelingsText}</p>
                  </div>
                  <ul>
                    {W.idea.feelings.map((f) => (
                      <li key={f.name}>
                        <img src={f.src} alt="" loading="lazy" decoding="async" />
                        <p><strong>{f.name}</strong>{f.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Chapter>

              <Chapter id="how" heading={W.how.heading}>
                <div className="prose"><p>{W.how.intro}</p></div>
                <ol className="steps">
                  <li>
                    <div className="steps__vis steps__vis--photo"><img src={W.how.choose.src} alt={W.how.choose.alt} loading="lazy" decoding="async" /></div>
                    <h3>{W.how.steps[0][0]}</h3><p>{W.how.steps[0][1]}</p>
                  </li>
                  <li>
                    <div className="steps__vis steps__vis--violet"><img src={W.how.join.src} alt={W.how.join.alt} loading="lazy" decoding="async" /></div>
                    <h3>{W.how.steps[1][0]}</h3><p>{W.how.steps[1][1]}</p>
                  </li>
                  <li>
                    <div className="steps__vis steps__vis--night">
                      {W.how.transform.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" decoding="async" />)}
                    </div>
                    <h3>{W.how.steps[2][0]}</h3><p>{W.how.steps[2][1]}</p>
                  </li>
                  <li>
                    <div className="steps__vis steps__vis--paper"><Receipt /></div>
                    <h3>{take[0]}</h3><p>{take[1]}</p>
                  </li>
                </ol>
                <Img className="fig--paper" src={W.how.system.src} alt={W.how.system.alt} caption={W.how.systemCaption} />
              </Chapter>

              <Chapter id="panel" heading={W.panel.heading}>
                <div className="prose">
                  <Paras items={W.panel.paragraphs} />
                  <p className="because">{W.panel.because}</p>
                </div>
                <div className="pair">
                  <Img src={W.panel.lever.src} alt={W.panel.lever.alt} caption={W.panel.leverCaption} />
                  <Img className="fig--round" src={W.panel.chip.src} alt={W.panel.chip.alt} caption={W.panel.chipCaption} />
                </div>
              </Chapter>

              <Chapter id="prototype" heading={W.prototype.heading}>
                <div className="prose"><Paras items={W.prototype.paragraphs} /></div>
                <div className="pair pair--proto">
                  <Img src={W.prototype.hw.src} alt={W.prototype.hw.alt} caption={W.prototype.hwCaption} />
                  <Img src={W.prototype.install.src} alt={W.prototype.install.alt} caption={W.prototype.installCaption} />
                </div>
                <PickAFeeling />
              </Chapter>

              <Chapter id="reflection" heading={W.library.heading}>
                <div className="prose"><Paras items={W.library.paragraphs} /></div>
                <h3 className="ch__sub">{W.next.heading}</h3>
                <div className="prose"><Paras items={W.next.paragraphs} /></div>
                <Img className="fig--paper" src={W.next.pipeline.src} alt={W.next.pipeline.alt} />
                <div className="takeaway">
                  <h3>{W.takeaway.heading}</h3>
                  <Paras items={W.takeaway.paragraphs} />
                </div>
                <a className="btn btn--primary" href="../index.html"><span className="btn__dot"><BackArrow /></span>Back to all work</a>
              </Chapter>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}

createRoot(document.getElementById("root")!).render(<WeilanPage />)
