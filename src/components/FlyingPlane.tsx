import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { PaperPlane } from "./PaperPlane"
import { prefersReducedMotion } from "../motion"

/** A paper plane that loops while the visitor reads, then points down to invite scrolling. */
export function FlyingPlane({ label }: { label: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const plane = planeRef.current
    const root = rootRef.current
    if (!plane || !root) return
    if (prefersReducedMotion()) { gsap.set(plane, { rotation: 90 }); return }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, defaults: { ease: "sine.inOut" } })
      tl.fromTo(plane, { x: -70, y: 12, rotation: -12, autoAlpha: 0 }, { x: -20, y: 0, rotation: 0, autoAlpha: 1, duration: 0.9, ease: "power2.out" })
        .to(plane, { keyframes: [
          { x: 10, y: -14, rotation: -40, duration: 0.3 },
          { x: 26, y: -38, rotation: -110, duration: 0.3 },
          { x: 8, y: -56, rotation: -190, duration: 0.3 },
          { x: -14, y: -38, rotation: -270, duration: 0.3 },
          { x: 0, y: 0, rotation: -360, duration: 0.3 },
        ] })
        .to(plane, { rotation: -270, duration: 0.4 })
        .to(plane, { y: 12, duration: 0.45, yoyo: true, repeat: 3 })
        .to(plane, { y: 46, autoAlpha: 0, duration: 0.5, ease: "power2.in" })
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()))
      io.observe(root)
      return () => io.disconnect()
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="flying-plane" aria-hidden="true">
      <PaperPlane ref={planeRef} className="flying-plane__plane" />
      {label && <span className="flying-plane__label">{label}</span>}
    </div>
  )
}
