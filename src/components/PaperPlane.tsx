import { forwardRef } from "react"

/** The paper plane glyph, nose pointing right. */
export const PaperPlane = forwardRef<HTMLDivElement, { color?: string; className?: string }>(function PaperPlane({ color = "#1A1B18", className }, ref) {
  return (
    <div ref={ref} className={className} style={{ width: 32, height: 26, transformOrigin: "50% 50%" }}>
      <svg width="32" height="26" viewBox="0 0 28 22" fill="none" style={{ display: "block" }} aria-hidden="true">
        <path d="M1 1 L27 11 L1 21 L7 11 Z" fill={color} />
        <path d="M7 11 L27 11" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
      </svg>
    </div>
  )
})
