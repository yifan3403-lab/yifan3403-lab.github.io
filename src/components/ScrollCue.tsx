import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { PaperPlane } from "./PaperPlane"
import { prefersReducedMotion } from "../motion"

/** Compact “scroll for more” chip: a tiny paper plane loops, then nods downward. */
export function ScrollCue({ label, hidden }: { label: string; hidden: boolean }) {
  const planeRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const plane = planeRef.current
    if (!plane) return
    if (prefersReducedMotion()) { gsap.set(plane, { rotation: 90 }); return }
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, defaults: { ease: "sine.inOut" } })
    tl.set(plane, { x: 0, y: 0, rotation: 0 })
      .to(plane, { keyframes: [
        { x: 4, y: -5, rotation: -60, duration: 0.25 },
        { x: 0, y: -9, rotation: -180, duration: 0.25 },
        { x: -4, y: -5, rotation: -270, duration: 0.25 },
        { x: 0, y: 0, rotation: -360, duration: 0.25 },
      ] })
      .set(plane, { rotation: 0 })
      .to(plane, { rotation: 90, duration: 0.35 })
      .to(plane, { y: 5, duration: 0.4, yoyo: true, repeat: 3 })
    return () => { tl.kill() }
  }, [])
  return (
    <div className={"scroll-cue" + (hidden ? " is-hidden" : "")} aria-hidden="true">
      <span className="scroll-cue__plane"><PaperPlane ref={planeRef} /></span>
      <span>{label}</span>
    </div>
  )
}
