import type { Project } from "../data"

export function CaseCard({ item, w, h }: { item: Project; w: number; h: number }) {
  return (
    <div className={"case-card" + (w < 230 ? " case-card--small" : "")} style={{ width: w, height: h, background: item.tint }}>
      <div className="case-card__cover" style={{ height: Math.round(h * 0.48), background: item.coverBg }}>
        {item.cover && <img src={item.cover} alt={item.coverAlt} draggable={false} loading="lazy"
          style={item.coverFit === "contain" ? { objectFit: "contain", padding: item.coverPad ?? "10%" } : item.coverPos ? { objectPosition: item.coverPos } : undefined} />}
        {!item.link && item.status && <span className="case-card__status" style={{ color: item.deep }}>{item.status}</span>}
      </div>
      <div className="case-card__body">
        <h3 className="case-card__name" style={{ color: item.deep }}>{item.name}</h3>
        <div className="case-card__rule" style={{ background: item.deep }} />
        <p className="case-card__line">{item.line}</p>
        <p className="case-card__tags" style={{ color: item.deep }}>{item.tags}</p>
      </div>
    </div>
  )
}
