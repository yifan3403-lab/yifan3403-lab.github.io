import { useEffect, useRef, useState } from "react"
import { prefersReducedMotion } from "../motion"

/**
 * A photo badge hanging from a cord. Lightweight 2D rope physics (Verlet), adapted from the
 * “Lanyard” idea: it swings in on load and can be dragged and flung.
 */
export function Lanyard({ photo, alt, narrow }: { photo: string; alt: string; narrow: boolean }) {
  const areaRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const ropeRef = useRef<SVGPathElement>(null)
  const handlers = useRef<{ down?: (e: React.PointerEvent) => void; move?: (e: React.PointerEvent) => void; up?: (e: React.PointerEvent) => void }>({})
  const [dragging, setDragging] = useState(false)
  const W = narrow ? 190 : 250
  const H = Math.round(W * 1.4)
  const N = 4
  const seg = narrow ? 34 : 52
  const ay = narrow ? -16 : -70
  const areaH = narrow ? ay + seg * N + H + 40 : 540

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const pts = Array.from({ length: N + 1 }, (_, i) => {
      const x = reduce ? 0 : i * seg * 0.85
      const y = reduce ? ay + i * seg : ay + i * seg * 0.35
      return { x, y, px: x, py: y }
    })
    const drag = { active: false, x: 0, y: 0, ox: 0, oy: 0 }
    let angle = 0, raf = 0, running = false, still = 0

    const draw = () => {
      const last = pts[N], prev = pts[N - 1]
      const target = -Math.atan2(last.x - prev.x, last.y - prev.y)
      angle += (target - angle) * 0.3
      if (cardRef.current) cardRef.current.style.transform = `translate(${last.x - W / 2}px, ${last.y - 6}px) rotate(${angle}rad)`
      let d = `M ${pts[0].x} ${pts[0].y}`
      for (let i = 1; i < N; i++) d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`
      d += ` L ${last.x} ${last.y}`
      ropeRef.current?.setAttribute("d", d)
    }
    const step = () => {
      const dt = 1 / 60, g = 2600, damp = 0.985
      for (let i = 1; i <= N; i++) {
        const p = pts[i]
        if (i === N && drag.active) continue
        const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp
        p.px = p.x; p.py = p.y
        p.x += vx; p.y += vy + g * dt * dt
      }
      if (drag.active) { const p = pts[N]; p.px = p.x; p.py = p.y; p.x = drag.x; p.y = drag.y }
      for (let k = 0; k < 14; k++) {
        for (let i = 1; i <= N; i++) {
          const a = pts[i - 1], b = pts[i]
          const wa = i - 1 === 0 ? 0 : 1
          const wb = i === N ? (drag.active ? 0 : 0.35) : 1
          const sum = wa + wb
          if (!sum) continue
          const dx = b.x - a.x, dy = b.y - a.y
          const dist = Math.hypot(dx, dy) || 0.0001
          const diff = (dist - seg) / dist
          a.x += (dx * diff * wa) / sum; a.y += (dy * diff * wa) / sum
          b.x -= (dx * diff * wb) / sum; b.y -= (dy * diff * wb) / sum
        }
      }
    }
    const tick = () => {
      step(); draw()
      let m = 0
      for (const p of pts) m = Math.max(m, Math.abs(p.x - p.px) + Math.abs(p.y - p.py))
      still = m < 0.02 && !drag.active ? still + 1 : 0
      if (still > 90) { running = false; return }
      raf = requestAnimationFrame(tick)
    }
    const start = () => { if (running) return; running = true; still = 0; raf = requestAnimationFrame(tick) }
    const local = (e: React.PointerEvent) => {
      const r = areaRef.current!.getBoundingClientRect()
      return { x: e.clientX - (r.left + r.width / 2), y: e.clientY - r.top }
    }
    handlers.current = {
      down: (e) => {
        const p = local(e)
        drag.active = true; drag.ox = p.x - pts[N].x; drag.oy = p.y - pts[N].y; drag.x = pts[N].x; drag.y = pts[N].y
        ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
        setDragging(true); start()
      },
      move: (e) => { if (!drag.active) return; const p = local(e); drag.x = p.x - drag.ox; drag.y = p.y - drag.oy },
      up: (e) => { drag.active = false; (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId); setDragging(false) },
    }
    draw()
    if (!reduce) start()
    return () => cancelAnimationFrame(raf)
  }, [narrow])

  return (
    <div ref={areaRef} className="lanyard" style={{ height: areaH }}>
      <svg className="lanyard__rope" width="1" height="1" aria-hidden="true">
        <path ref={ropeRef} d={`M 0 ${ay} L 0 ${ay + N * seg}`} fill="none" stroke="#1A1B18" strokeWidth={narrow ? 6 : 8} strokeLinecap="round" />
      </svg>
      <div ref={cardRef} className={"lanyard__card" + (dragging ? " is-dragging" : "")} role="img" aria-label={alt}
        style={{ width: W, height: H, transform: `translate(${-W / 2}px, ${ay + N * seg - 6}px)` }}
        onPointerDown={(e) => handlers.current.down?.(e)} onPointerMove={(e) => handlers.current.move?.(e)}
        onPointerUp={(e) => handlers.current.up?.(e)} onPointerCancel={(e) => handlers.current.up?.(e)}>
        <div className="lanyard__face">
          <img src={photo} alt="" draggable={false} />
          <div className="lanyard__stripe" />
        </div>
        <div className="lanyard__clip" aria-hidden="true" />
      </div>
    </div>
  )
}
