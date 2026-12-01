import { CvViewer, openCv } from "./CvViewer"
import { DrawUnderline } from "./DrawUnderline"
import { SITE } from "../data"

export type PageKey = "work" | "about" | "off"

function LogoMark() {
  return (
    <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#1A1B18" />
      <g transform="translate(8.00 50.90) scale(0.05400)">
        <defs>
          <linearGradient id="awlogo" gradientUnits="userSpaceOnUse" x1="0" y1="-700" x2="889" y2="0">
            <stop offset="0.08" stopColor="#E5F0C4" />
            <stop offset="0.55" stopColor="#DFEBF7" />
            <stop offset="0.95" stopColor="#FCE3DB" />
          </linearGradient>
        </defs>
        <path d="M0 0 256 -700H409L664 0H521L466 -159H197L142 0ZM430 -264 332 -546 234 -264Z" fill="url(#awlogo)" />
        <circle cx="801.0" cy="-88.0" r="88.0" fill="url(#awlogo)" />
      </g>
    </svg>
  )
}

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
  </svg>
)
const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h6" />
  </svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </svg>
)

/** `root` is the relative path back to the site root from the current page ("./" or "../"). */
export function Header({ page, root }: { page: PageKey; root: string }) {
  const nav: [PageKey, string, string][] = [["work", "Work", root + "index.html"], ["about", "About", root + "about/index.html"], ["off", "Off Hours", root + "off-hours/index.html"]]
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <a className="logo draw-host" href={root + "index.html"} aria-label="Adriana Wang, home">
            <LogoMark />
            <span className="logo__name">{SITE.name}</span>
            <DrawUnderline className="draw--logo" />
          </a>
        </div>
        <nav className="site-nav" aria-label="Main">
          {nav.map(([key, label, href]) => (
            <a key={key} className="pill" href={href} aria-current={page === key ? "page" : undefined}><span>{label}</span></a>
          ))}
        </nav>
        <div className="site-header__icons">
          <a className="icon-btn draw-host" href={"mailto:" + SITE.email} aria-label="Email">
            <MailIcon /><DrawUnderline className="draw--icon" />
          </a>
          {SITE.linkedinUrl && (
            <a className="icon-btn draw-host" href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon /><DrawUnderline className="draw--icon" />
            </a>
          )}
          {SITE.resumeUrl ? (
            <a className="icon-btn draw-host" href={SITE.resumeUrl} onClick={openCv} aria-label="Resume">
              <FileIcon /><DrawUnderline className="draw--icon" />
            </a>
          ) : (
            <span className="icon-btn draw-host" role="link" aria-disabled="true" aria-label="Resume" title="Resume" tabIndex={0}>
              <FileIcon /><DrawUnderline className="draw--icon" />
            </span>
          )}
        </div>
      </div>
      {SITE.resumeUrl && <CvViewer />}
    </header>
  )
}
