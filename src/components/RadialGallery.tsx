import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { Project } from "../data"
import { CaseCard } from "./CaseCard"
import { prefersReducedMotion } from "../motion"

gsap.registerPlugin(ScrollTrigger)

interface Props {
  items: Project[]
  radius?: number
  tabletRadius?: number
  mobileRadius?: number
  /** Degrees between neighbouring cards. 60° shows the centre card and one on each side. */
  spacing?: number
  /** Share of the circle visible above the fold (%). */
  visible?: number
  /** Scroll distance (px) the section stays pinned. */
  pinDistance?: number
}

/**
 * Radial scroll gallery (GSAP ScrollTrigger). The cases repeat around a wheel; while the section is
 * on screen every pixel scrolled turns the wheel, so it keeps cycling BayGenius → Weilan Planet → PosWell.
 */
export function RadialGallery({ items, radius = 480, tabletRadius = 360, mobileRadius = 220, spacing = 60, visible = 48, pinDistance = 3200 }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const rotRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1100)
  const [hovered, setHovered] = useState<number | null>(null)
  // Read once, before the first render: switching layouts after GSAP has pinned the wheel would break the DOM.
  const [reduce] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth || 1100))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const narrow = width < 640
  const n = items.length
  const r = narrow ? mobileRadius : width < 900 ? tabletRadius : radius
  const D = r * 2
  const cardW = narrow ? 180 : 260
  const cardH = narrow ? 260 : 360
  const perTurn = Math.max(n, Math.floor(360 / Math.max(10, spacing)))
  const slots = n ? Math.max(n, Math.floor(perTurn / n) * n) : 0
  const step = slots ? 360 / slots : 0
  const vis = Math.max(10, Math.min(100, visible)) / 100
  const areaH = Math.round(D * vis + cardH * 0.75 + 60)
  const distance = narrow ? Math.round(pinDistance * 0.7) : pinDistance
  const degPerPx = (step * n) / Math.max(1, distance / 2)

  useEffect(() => {
    if (reduce || !pinRef.current || !rotRef.current || !slots) return
    const pin = pinRef.current
    const rot = rotRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(".rg-item", { scale: 0, autoAlpha: 0 }, {
        scale: 1, autoAlpha: 1, duration: 1.2, ease: "back.out(1.2)", stagger: 0.05,
        scrollTrigger: { trigger: pin, start: "top 80%", toggleActions: "play none none reverse" },
      })
      ScrollTrigger.create({ trigger: pin, pin: true, start: "center center", end: "+=" + distance, invalidateOnRefresh: true })
      gsap.to(rot, {
        rotation: () => -degPerPx * ((rootRef.current?.offsetHeight || 0) + window.innerHeight),
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
      })
    }, pin)

    // Show only the centre card and its two neighbours; cards further round fade out.
    const slotEls = Array.from(pin.querySelectorAll<HTMLElement>(".rg__slot"))
    const showThree = () => {
      const deg = Number(gsap.getProperty(rot, "rotation")) || 0
      slotEls.forEach((el, k) => {
        let a = (k * step + deg) % 360
        if (a < 0) a += 360
        const d = Math.min(a, 360 - a)
        const o = Math.max(0, Math.min(1, 1 - (d - step - 6) / 30))
        el.style.opacity = String(o)
        el.style.visibility = o < 0.01 ? "hidden" : "visible"
      })
    }
    showThree()
    gsap.ticker.add(showThree)
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener("load", onLoad)
    return () => { gsap.ticker.remove(showThree); clearTimeout(t); window.removeEventListener("load", onLoad); ctx.revert() }
  }, [reduce, distance, r, slots, step, degPerPx])

  if (!n) return null

  // Reduced motion: a simple row of the three cases.
  if (reduce) {
    return (
      <section ref={rootRef} className="rg rg--static" aria-label="Work">
        {items.map((item) => {
          const card = <CaseCard item={item} w={narrow ? 210 : 260} h={narrow ? 300 : 360} />
          return item.link ? <a key={item.name} href={item.link} style={{ textDecoration: "none" }}>{card}</a> : <div key={item.name}>{card}</div>
        })}
      </section>
    )
  }

  return (
    <section ref={rootRef} className="rg" aria-label="Work">
      <div ref={pinRef} className="rg__pin">
        <div className="rg__area" style={{ height: areaH }}>
          <div className="rg__wheel" style={{ width: D, height: D, marginLeft: -D / 2, bottom: -(D * (1 - vis)) }}>
            <div ref={rotRef} className="rg__rot">
              <ul className="rg__ul">
                {Array.from({ length: slots }, (_, k) => {
                  const item = items[k % n]
                  const primary = k < n
                  const angle = ((k * step - 90) * Math.PI) / 180
                  const x = r * Math.cos(angle)
                  const y = r * Math.sin(angle)
                  const cls = "rg__hit" + (hovered === k ? " is-hovered" : hovered !== null ? " is-dim" : "")
                  const handlers = {
                    onMouseEnter: () => setHovered(k),
                    onMouseLeave: () => setHovered(null),
                    onFocus: () => setHovered(k),
                    onBlur: () => setHovered(null),
                  }
                  const card = <CaseCard item={item} w={cardW} h={cardH} />
                  return (
                    <li key={k} className="rg__slot" style={{ zIndex: hovered === k ? 100 : 10, transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${(angle * 180) / Math.PI + 90}deg)` }}>
                      <div className="rg-item">
                        {item.link ? (
                          <a className={cls} href={item.link} tabIndex={primary ? 0 : -1} aria-hidden={primary ? undefined : true} {...handlers}>{card}</a>
                        ) : (
                          <div className={cls} role="group" tabIndex={primary ? 0 : -1} aria-hidden={primary ? undefined : true}
                            aria-label={primary ? (item.status ? `${item.name}, ${item.status.toLowerCase()}` : item.name) : undefined} {...handlers}>{card}</div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
