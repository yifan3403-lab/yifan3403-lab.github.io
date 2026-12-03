import resumePdf from "./assets/Adriana_Wang_Resume.pdf?url"
// All site copy and links live here, so text changes never require touching layout code.
import coverBay from "./assets/cover-baygenius-bayer.png"
import coverWei from "./assets/weilan/cover-award.jpg"
import coverPos from "./assets/cover-poswell-sketch.png"

export const SITE = {
  name: "Adriana Wang",
  email: "yifan3403@gmail.com",
  /** Public CV (no phone number). Replace src/assets/Adriana_Wang_Resume.pdf to update it. */
  resumeUrl: resumePdf,
  /** LinkedIn profile URL. Leave empty to hide the LinkedIn icon. */
  linkedinUrl: "https://www.linkedin.com/in/adriana-wang-ab2b01353/",
}

export const WORK = {
  headline: "I love turning user pain points into actionable design solutions.",
  subline: "Here’s what that looks like in practice.",
  planeLabel: "Scroll to see my work",
}

export interface Project {
  name: string
  line: string
  tags: string
  status: string
  tint: string
  deep: string
  cover?: string
  coverAlt: string
  /** "contain" shows the whole image (logos); default "cover" fills the frame. */
  coverFit?: "cover" | "contain"
  /** Space around a "contain" cover, e.g. "10%". */
  coverPad?: string
  /** CSS object-position for a "cover" image, e.g. "50% 30%". */
  coverPos?: string
  /** Background behind the cover image (for transparent PNGs). */
  coverBg?: string
  /** Case study URL. Empty = not clickable. */
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: "BayGenius",
    line: "A conversational AI that helps pharma sales reps prepare for visits and capture what they learn.",
    tags: "Conversational AI · UX Flow · Internship",
    status: "",
    tint: "#E5F0C4",
    deep: "#48660F",
    cover: coverBay,
    coverAlt: "Bayer logo",
    coverFit: "contain",
    coverBg: "#FFFFFF",
    link: "",
  },
  {
    name: "Weilan Planet",
    line: "An interactive installation concept that helps migrant children express feelings through shared storytelling.",
    tags: "Interaction System · User Research · Red Dot 2025 (Concept)",
    status: "",
    tint: "#DFEBF7",
    deep: "#2A5A8C",
    cover: coverWei,
    coverAlt: "The Red Dot Design Concept 2025 certificate next to the winner board showing Weilan Planet",
    coverPos: "50% 30%",
    link: "weilan-planet/index.html",
  },
  {
    name: "PosWell",
    line: "Sensing lower-limb posture, from experiments to a wearable prototype.",
    tags: "Research · Prototyping · Project Direction",
    status: "",
    tint: "#FCE3DB",
    deep: "#8C412E",
    cover: coverPos,
    coverAlt: "Side-view sketch of the PosWell wearable on a sneaker",
    coverFit: "contain",
    coverPad: "2%",
    coverBg: "#FFFFFF",
    link: "",
  },
]

export const ABOUT = {
  badge: "Open to work",
  greetings: ["Hello,", "你好,", "Hi,"],
  role: "Product Designer",
  paragraphs: [
    "I’m a product designer with hands-on experience across design, code, and technology.",
    "Empathy is what drew me to design. I readily notice where people struggle, and I want to turn those pain points into solutions that address real problems.",
  ],
  photoAlt: "Adriana smiling with her eyes closed, holding a teal plush rabbit.",
  planeLabel: "Scroll to see my research",
  research: [
    {
      org: "Pervasive Human Computer Interaction Lab, Tsinghua University",
      meta: "Information Handoff Project · May 2025 – Feb 2026",
      desc: "Helped create an interview outline for approximately 50 participants and worked on designing a device-adaptive interaction system. Independently developed Python-based scene recognition functions for its backend.",
    },
    {
      org: "Institute for Network Science and Cyberspace, Tsinghua University",
      meta: "Misinformation Team · Jun 2025 – Sep 2026",
      desc: "Contributed to study design and assisted with drafting and revising two accepted papers. Built the ContraNote dataset from X Community Notes data, organized comment data on misleading posts, and supported annotation and evaluation.",
    },
  ],
}

export const OFF_HOURS = {
  intro: "Outside of work, most of my life is music and sports.",
  folder: {
    title: "Off Hours",
    subtitle: "Music and sports",
    line: "",
    footer: "Adriana Wang",
    wordmark: "",
    openLabel: "Open my diary",
    closeLabel: "Close my diary",
  },
  music: {
    title: "Music",
    paragraphs: [
      "Music was my first discipline, and it still fills most of my day. Wherever I’m going, I have headphones on.",
      "I play the clarinet. I’ve spent more than 15 years in symphony orchestras and performed part-time as a clarinetist with a professional philharmonic. In an orchestra, no part stands on its own: the music only works when every section plays for the whole piece. Those years gave me a deep sense of belonging to a team, and taught me to be just as comfortable following as leading.",
      "My bachelor’s degree in recording arts showed me the other side of music. In my free time, I still arrange and write my own pieces. Sometimes I’m walking down the street with my headphones on and hear a track I’ve just finished. In those moments, I feel deeply fulfilled and proud of what I’ve made.",
    ],
  },
  sports: {
    title: "Sports",
    paragraphs: [
      "I love sports, but skiing is my favorite. Every winter, you’ll find me at a different mountain.",
      "I love being on the snow, with peaks rising on both sides as I ride down. That’s when I feel the most free and carefree.",
    ],
  },
}
