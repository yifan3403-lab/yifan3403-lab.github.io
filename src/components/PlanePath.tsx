import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PaperPlane } from "./PaperPlane"
import { ScrollCue } from "./ScrollCue"
import { prefersReducedMotion } from "../motion"

gsap.registerPlugin(ScrollTrigger)

/**
 * Dashed guide line with a paper plane. While the visitor reads, the plane loops and nods forward;
 * once they scroll, it flies along the line.
 * corner: top-left → across → down the empty right side → bottom-right (wide screens).
 * swoop: stays in the top space and lands back on the left (narrow screens).
 */
export function PlanePath({ label, topZone }: { label: string; topZone: number }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const idle = useRef<gsap.core.Timeline | null>(null)
  const [size, setSize] = useState({ w: 800, h: 600 })
  const [cue, setCue] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 800, h: el.clientHeight || 600 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // If the plane starts below the first screen, show a looping plane at the bottom of the
  // screen until the visitor scrolls, so they know there is more below.
  useEffect(() => {
    const check = () => {
      const el = rootRef.current
      if (!el) return
      const startBelowFold = el.getBoundingClientRect().top + 30 > window.innerHeight
      setCue(window.scrollY < 40 && startBelowFold)
    }
    check()
    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check) }
  }, [])

  const { w, h } = size
  const shape = w >= 900 ? "corner" : "swoop"
  const z = Math.min(topZone, h)
  const start = { x: 0.03 * w, y: 14 }
  const end = shape === "corner" ? { x: 0.93 * w, y: h - 12 } : { x: 0.05 * w, y: z - 12 }
  const d = shape === "corner"
    ? `M ${start.x} ${start.y} C ${0.3 * w} 0, ${0.72 * w} ${0.02 * z}, ${0.84 * w} ${0.75 * z} S ${0.98 * w} ${0.45 * h}, ${0.85 * w} ${0.62 * h} S ${0.8 * w} ${0.9 * h}, ${end.x} ${end.y}`
    : `M ${start.x} ${start.y} C ${0.4 * w} 0, ${0.8 * w} ${0.12 * z}, ${0.72 * w} ${0.46 * z} S ${0.2 * w} ${0.72 * z}, ${end.x} ${end.y}`

  // Idle loop while reading.
  useEffect(() => {
    const inner = innerRef.current
    if (!inner || prefersReducedMotion()) return
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9, defaults: { ease: "sine.inOut" } })
    tl.to(inner, { keyframes: [
      { x: 8, y: -10, rotation: -45, duration: 0.3 },
      { x: 12, y: -26, rotation: -120, duration: 0.3 },
      { x: 0, y: -36, rotation: -200, duration: 0.3 },
      { x: -10, y: -22, rotation: -280, duration: 0.3 },
      { x: 0, y: 0, rotation: -360, duration: 0.3 },
    ] })
      .set(inner, { rotation: 0 })
      .to(inner, { x: 10, duration: 0.35, yoyo: true, repeat: 3 })
    idle.current = tl
    return () => { tl.kill(); idle.current = null; gsap.set(inner, { clearProps: "transform" }) }
  }, [])

  // Fly along the line with scroll.
  useEffect(() => {
    const place = (v: number) => {
      const path = pathRef.current, plane = planeRef.current
      if (!path || !plane) return
      const len = path.getTotalLength()
      const at = Math.min(Math.max(v, 0), 1) * len
      const a = path.getPointAtLength(at)
      const b = path.getPointAtLength(Math.min(len, at + 1))
      const c = at + 1 > len ? path.getPointAtLength(Math.max(0, at - 1)) : a
      const ang = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI
      plane.style.transform = `translate(${a.x - 16}px, ${a.y - 13}px) rotate(${ang}deg)`
      const tl = idle.current
      if (tl) {
        if (v > 0.02 && !tl.paused()) { tl.pause(); gsap.to(innerRef.current, { x: 0, y: 0, rotation: 0, duration: 0.3 }) }
        else if (v <= 0.02 && tl.paused()) tl.restart()
      }
      if (labelRef.current) labelRef.current.style.opacity = v > 0.04 ? "0" : "1"
    }
    const st = ScrollTrigger.create({
      trigger: rootRef.current,
      start: "top 75%",
      end: shape === "corner" ? "bottom bottom" : "top 25%",
      onUpdate: (self) => place(self.progress),
      onRefresh: (self) => place(self.progress),
    })
    place(st.progress)
    return () => st.kill()
  }, [d, shape])

  return (
    <>
    <ScrollCue label={label} hidden={!cue} />
    <div ref={rootRef} className="plane-path" aria-hidden="true">
      <svg className="plane-path__line">
        <path ref={pathRef} d={d} fill="none" stroke="#A8A59B" strokeWidth="1.5" strokeDasharray="4 8" strokeLinecap="round" />
        <circle cx={end.x} cy={end.y} r="3" fill="#A8A59B" />
      </svg>
      {label && <div ref={labelRef} className="plane-path__label" style={{ left: start.x + 30, top: start.y + 14 }}>{label}</div>}
      <div ref={planeRef} className="plane-path__plane">
        <PaperPlane ref={innerRef} />
      </div>
    </div>
    </>
  )
}
