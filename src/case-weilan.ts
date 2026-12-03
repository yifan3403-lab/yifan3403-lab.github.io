// Weilan Planet case study: all copy, image imports and alt text live here.
import cover from "./assets/weilan/cover-award.jpg"
import panelWhite from "./assets/weilan/panel-white.jpg"
import panelLever from "./assets/weilan/panel-lever.jpg"
import nfc from "./assets/weilan/nfc.jpg"
import stepChoose from "./assets/weilan/step-choose.jpg"
import stepJoin from "./assets/weilan/step-join.jpg"
import rProt from "./assets/weilan/role-protagonist.png"
import rSupp from "./assets/weilan/role-supporter.png"
import rChal from "./assets/weilan/role-challenger.png"
import fLoss from "./assets/weilan/feel-loss.png"
import fConfusion from "./assets/weilan/feel-confusion.png"
import fAnger from "./assets/weilan/feel-anger.png"
import fFear from "./assets/weilan/feel-fear.png"
import fHope from "./assets/weilan/feel-hope.png"
import fCompanionship from "./assets/weilan/feel-companionship.png"
import install from "./assets/weilan/install.jpg"
import hwDemo from "./assets/weilan/hw-demo.jpg"
import diagramFlow from "./assets/weilan/diagram-flow.jpg"
import diagramSystem from "./assets/weilan/diagram-system.jpg"
import diagramPipeline from "./assets/weilan/diagram-pipeline.jpg"
import sIdle from "./assets/weilan/state-idle.jpg"
import sLoneliness from "./assets/weilan/state-loneliness.jpg"
import sFulfillment from "./assets/weilan/state-fulfillment.jpg"
import sLoss from "./assets/weilan/state-loss.jpg"
import sHope from "./assets/weilan/state-hope.jpg"
import sCompanionship from "./assets/weilan/state-companionship.jpg"

export const WEILAN = {
  title: "Weilan Planet",
  awards: [
    { tier: "gold", name: "Red Dot Award", detail: "Design Concept 2025" },
    { tier: "silver", name: "MUSE Design Awards", detail: "2025 Silver Winner" },
  ],
  lede: "A shared storytelling installation that helps migrant children say what they feel without having to say it out loud.",
  tags: ["Installation", "Interaction", "Education"],
  meta: [
    ["Role", "UX research and interaction design"],
    ["Team", "5 designers"],
    ["Duration", "12 days"],
    ["Built with", "Arduino, Python, RFID, 3D printing"],
  ] as [string, string][],
  hero: {
    src: cover,
    alt: "The Red Dot Design Concept 2025 certificate lies next to the winner board, which shows Weilan Planet with photos of the planet-shaped panel and the cardboard installation.",
  },

  nav: [
    ["overview", "Overview"],
    ["problem", "Problem"],
    ["research", "Research"],
    ["question", "Design question"],
    ["inspiration", "Inspiration"],
    ["idea", "The idea"],
    ["how", "How it works"],
    ["panel", "Interaction panel"],
    ["prototype", "Prototype"],
    ["reflection", "Reflection"],
  ] as [string, string][],

  what: {
    heading: "What is Weilan Planet?",
    paragraphs: [
      "An interactive installation for Weilan Library, a community library for migrant children. A child picks a physical tag that stands for a feeling and places it on a planet-shaped panel. The screen turns it into a scene, and other children add to it, each in a different role. A private feeling becomes a shared story.",
      "This was not a class assignment. One of our teammates volunteers at the library, and we wanted to help with a problem we saw there. The concept won a Red Dot Award: Design Concept 2025, in Education and Learning.",
    ],
  },
  role: {
    heading: "My role",
    paragraphs: [
      "Conducted user research and analysis, helped generate the concept, designed the interaction panel, worked on the prototype, and presented the concept.",
    ],
  },

  problem: {
    heading: "Migrant children have feelings, but sharing them doesn’t always feel safe.",
    paragraphs: [
      "Migrant children are minors (usually 0–17) who live and study away from the place their family is officially registered, mostly because their parents moved for work. Many parents do factory work, small trade, cleaning or delivery, with unstable income and few resources for children’s care and education. City residency rules can still limit their access to good public schools and to local high schools.",
      "Weilan Library is a community library for migrant children. It offers a stable space for reading and simply being there, away from academic pressure and without being judged. It gave us access to the field, and later a place to set up the installation.",
    ],
  },
  found: {
    heading: "What we found",
    intro: "We {u|spent about 26 hours} on user research. We interviewed the library’s founder, long-term volunteers and board members, and observed how the children behave.",
    subhead: "Five findings came out of it.",
    finds: [
      ["They long for good things, and guard against them.", "Years of unstable family life and an uncertain future dull the sense of hope. Many children learn to expect less as a way to protect themselves. What looks like indifference is often repeated disappointment."],
      ["Their feelings are protected, not missing.", "Children are often expected to comply rather than speak. Over time, holding back becomes a survival strategy, not because the feelings are gone but because saying them feels risky or pointless."],
      ["One yardstick measures everything.", "Academic results are the main way a child is valued. Creativity, emotional awareness and social sensitivity get overlooked, so there is little room to explore who they are."],
      ["Moving around blurs their sense of self.", "Constant change weakens the sense of familiarity and safety. Children struggle to build a steady view of themselves and look for belonging in substitute spaces, such as virtual or imagined worlds."],
      ["They grow up too early.", "Pressures outside school push them into responsibilities beyond their age. They seem mature, but underneath they are anxious and restrained, an early adulthood without stability."],
    ] as [string, string][],
  },
  question: {
    heading: "Our design question",
    question: "How might we use Weilan Library as a platform to create {w|a more inclusive way to communicate}, one that allows free expression, so migrant children can {w|encourage and connect with each other}, loosen the grip of a single yardstick on how they see themselves, and gain {w|a sense of self-worth, lasting belonging, confidence and inner strength}?",
  },

  origin: {
    heading: "Where the idea came from",
    intro: "Our inspiration was {m|Brené Brown’s talk The power of vulnerability}. We turned its four lessons into four what-ifs.",
    colLearning: "Learning",
    colWhatIf: "What if",
    rows: [
      ["Vulnerability is at the heart of connection.", "Let pain grow gain", "A safe, real space where children can show their pain, so it leads to connection."],
      ["Empathy comes from listening and responding.", "From empathy to co-creation", "Other children respond as onlookers and co-create a way through. They build empathy and reflect on their own situation too."],
      ["Accepting your vulnerability brings growth.", "Facing and transforming challenges together", "Putting feelings outside themselves and working on them with others is both expression and a step toward self-acceptance."],
      ["Vulnerability sparks creativity.", "Embracing imperfection and collective creativity", "By sharing difficulty, children let go of needing to be right and spark ideas in each other."],
    ] as [string, string, string][],
    pathText: "Together they gave us a path: start from one child’s pain, bring in several roles, give each a cue, build a story together, and end it openly.",
    path: { src: diagramFlow, alt: "Diagram titled From personal pain to collective creation. One child’s pain, peer collaboration through roles (challengers who highlight constraints, supporters who offer empathy), emotional cue tags, a co-created story, an open ending, and a reading list of similar stories in the library." },
  },

  idea: {
    heading: "Children express feelings through a planet’s story, with peers as supporters or challengers.",
    banner: { src: panelWhite, alt: "The white planet-shaped panel with colourful tags in its slots, while a hand holds the replay lever." },
    intro: "Each child takes one of three roles, and each role looks different on screen. A feeling that other children help shape becomes shared instead of private.",
    roles: [
      { src: rProt, label: "Protagonist", purpose: "Core emotional theme", text: "A planet that carries the child’s pain, through the feeling they choose. A tree on it changes as the story unfolds.", alt: "Line sketch of a planet with a tree growing from it and one waving arm." },
      { src: rSupp, label: "Supporter", purpose: "Comfort and grounding", text: "Satellites that respond with different kinds of comfort, depending on the feelings chosen.", alt: "Line sketch of a ringed planet with a small satellite." },
      { src: rChal, label: "Challenger", purpose: "Realistic friction", text: "Alien-like arrivals that bring disturbance and friction, depending on the feelings chosen.", alt: "Line sketch of an alien-like creature emerging from a cratered moon." },
    ],
    feelingsHeading: "Feelings become planets, not sentences.",
    feelingsText: "Many children protect themselves by staying quiet. A planet lets them show a feeling without describing it or being labeled for it.",
    feelings: [
      { src: fLoss, name: "Loss", text: "An alien invasion that takes something away." },
      { src: fConfusion, name: "Confusion", text: "Something formless and drifting." },
      { src: fAnger, name: "Anger", text: "An unstable volcano, ready to erupt." },
      { src: fFear, name: "Fear", text: "A dark, elusive shadow." },
      { src: fHope, name: "Hope", text: "Stars flickering across the planet." },
      { src: fCompanionship, name: "Companionship", text: "Intertwined, rainbow-like lights." },
    ],
  },

  how: {
    heading: "How it works",
    intro: "Children choose a tag from the wall and place it on the interaction panel, then speak their thoughts into a microphone. An AI model reads the tags and what they say, and builds one picture on screen. A reading list comes out at the end.",
    choose: { src: stepChoose, alt: "A hand picks a purple tag from the painted cardboard wall, among other colourful tags." },
    join: { src: stepJoin, alt: "A hand places a tag into a slot on the planet-shaped panel, below the screen." },
    transform: [
      [sLoneliness, "A planet with a bare, withered tree."],
      [sCompanionship, "A satellite with a flower inside floating above a planet."],
    ] as [string, string][],
    steps: [
      ["Choose", "One child picks an emotion tag."],
      ["Join", "Peers add their own tags and voices."],
      ["Transform", "The story changes together, with no fixed ending."],
      ["Take away", "AI recommends books that speak to the child’s pain, so they find their own answer by reading."],
    ] as [string, string][],
    systemCaption: "The system: a wall of tags and the interaction panel feed an AI-assisted story on screen, and a reading list comes out.",
    system: { src: diagramSystem, alt: "System diagram: children choose tags from the wall, place them on the interaction panel and add voice. An AI model interprets them into a visual narrative on a display, and a reading list or book match is printed." },
  },

  panel: {
    heading: "Children join by placing physical tags, and use a slider to replay the story.",
    paragraphs: [
      "Each feeling is a tag you can hold, with an RFID chip hidden inside so the system knows which one was placed. The slots on the panel come in different sizes, one for each type of tag. Voice can add detail, but nothing has to be said.",
      "A lever slides along a time slot to replay or reverse the story, so the protagonist can come back and see what the others added.",
    ],
    because: "For these children, expression is conditional, not absent. A physical, low-effort way to begin lowers the risk of speaking up.",
    lever: { src: panelLever, alt: "Close-up of a hand holding the replay lever in the curved time slot of the panel." },
    chip: { src: nfc, alt: "Two hands press a small chip sticker into the base of a violet tag." },
    leverCaption: "The time slot and lever.",
    chipCaption: "A chip inside each tag.",
  },

  prototype: {
    heading: "Our prototype uses Arduino, Python and pre-rendered video to simulate the core experience.",
    paragraphs: [
      "3D-printed tags carry RFID patches that an RC522 reader recognises. Buttons confirm the input and trigger a thermal printer, and a Python program switches the on-screen scenes. The scenes are pre-rendered and stand in for the AI generation we plan to build.",
      "The frame is cardboard, built by hand and painted locally. Beyond the panel, the system needs only one computer, one display and one microphone, so each library or school can build its own to suit its space.",
    ],
    hw: { src: hwDemo, alt: "A laptop running the Python program next to an Arduino board, an RFID reader, buttons, a thermal printer and a red key fob on a white table." },
    hwCaption: "Arduino, RC522 reader, buttons and a thermal printer.",
    install: { src: install, alt: "A corner of the library with the cardboard installation: a painted wall, a screen, and the panel on a small shelf, next to a bookcase." },
    installCaption: "The cardboard installation in the library.",
  },

  tryIt: {
    heading: "Pick a feeling",
    intro: "These are the six screens from our working demo. Pick one to see what the children see, and which role places it.",
    states: [
      { key: "idle", label: "Idle", role: "Idle mode", src: sIdle, alt: "Idle screen: a small planet with a tree at the centre, other planets and objects orbiting it, and a small figure standing below.", note: "An animation plays while the device waits for the first child to place a tag." },
      { key: "loneliness", label: "Loneliness", role: "Protagonist", src: sLoneliness, alt: "Loneliness screen: a close-up of a planet with a bare, withered tree.", note: "The protagonist picks loneliness. The tree that mirrors their state withers." },
      { key: "fulfillment", label: "Fulfillment", role: "Supporter", src: sFulfillment, alt: "Fulfillment screen: a planet with a flourishing tree, a ringed planet above, and two figures holding lamps toward each other.", note: "The protagonist has a new friend. They hold lamps toward each other, showing they want to be friends, in a soft glow." },
      { key: "loss", label: "Loss", role: "Challenger", src: sLoss, alt: "Loss screen: a pink cratered creature crashing toward a planet and eating into it.", note: "The protagonist loses a friend again. The planet is being eaten away, and a menacing glow spreads around it." },
      { key: "hope", label: "Hope", role: "Supporter", src: sHope, alt: "Hope screen: a planet with a tall tree and glowing flowers growing from it.", note: "The protagonist stops looking outward for support and looks inward instead, creating hope on their own." },
      { key: "companionship", label: "Companionship", role: "Supporter", src: sCompanionship, alt: "Companionship screen: a satellite with a flower inside floating above a planet.", note: "The protagonist reaches out to friends again. The satellite is the connection between them, and the flower is its power source." },
    ],
  },

  library: {
    heading: "What the library said",
    paragraphs: [
      "We presented the concept and the working demo to our co-creators at Weilan Library. They felt that, if built, it could be a meaningful addition to the library. It encourages children to express themselves through co-creation, and it connects their own experiences to books, so they can look for answers to real questions through reading.",
    ],
  },

  next: {
    heading: "The AI part is still ahead",
    paragraphs: [
      "I have not built the full technical system yet, but I mapped out the pipeline and I believe the concept is feasible. Speech and emotional tags feed a language analysis, which drives image generation and a real-time rendering engine, so the scene keeps changing as children add tags and voice. I hope to build the complete system.",
    ],
    pipeline: { src: diagramPipeline, alt: "Pipeline diagram: speech and text, natural language processing, image generation with Stable Diffusion, and a real-time rendering engine, driven by emotional tags and voice input." },
  },

  takeaway: {
    heading: "Safety comes before expression.",
    paragraphs: [
      "Children don’t open up because we ask them to. They open up when saying something carries no risk. So we built that safety into the materials, the roles, and the way a story ends.",
      "Using design to support others also strengthened my decision to keep working in this direction.",
    ],
  },
}
