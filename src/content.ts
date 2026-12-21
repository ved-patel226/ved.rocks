// ---------------------------------------------------------------------------
// Everything you'll want to edit lives here.
// The bio, notes, posts and travel photos are starter content — swap in your own.
// ---------------------------------------------------------------------------

import bridgeImage from "./assets/spaghetti-bridge.jpg"
import warrenTrussImage from "./assets/warren-truss.jpg"
import marioGif from "./assets/super-mario-bros.gif"
import carRacingVideo from "./assets/car-racing-v2.mp4"
import rcPlaneImage from "./assets/rc-plane.png"
import stemRacingImage from "./assets/stem-racing.png"
import panamoraImage from "./assets/project-panamora.jpg"
import assettoImage from "./assets/project-assettocorsarl.jpg"
import rcssImage from "./assets/project-rcss.png"
import payMeBackImage from "./assets/project-pay-me-back.png"
import boosterImage from "./assets/project-booster.jpg"
import trackmaniaImage from "./assets/project-trackmania.jpg"
import orbitronImage from "./assets/project-orbitron.png"
import collisionImage from "./assets/project-collisionsense.jpg"
import liveifyImage from "./assets/project-liveify.jpg"
import madmoneyImage from "./assets/project-madmoney.jpg"

export const site = {
  handle: "@ved-patel226",
  // Where clicking the big title takes people.
  titleHref: "https://github.com/ved-patel226",
  titleHrefLabel: "Ved on GitHub",
}

export type BioImage = {
  src: string
  alt: string
  caption?: string
  /** Use "video" for a silent looping clip; "image" (default) for photos and GIFs. */
  kind?: "image" | "video"
  /**
   * Display size — this is the only size knob; there is no separate pixel width.
   * - In an image-row: a number is the relative width share (e.g. 2 is twice
   *   as wide as 1), or a CSS track like "60%" / "2fr". Defaults to 1.
   * - Standalone image: a number is rem (e.g. 20 = 20rem), or any CSS width
   *   like "18rem" / "60%". Defaults to the full column width.
   */
  size?: number | string
}

export type BioBlock =
  | string
  | {
      type: "video"
      embedUrl: string
      title: string
      /** Summary shown in the dropdown before the clip is revealed. */
      spoiler: string
    }
  | ({ type: "image" } & BioImage)
  | {
      /** Images shown side by side in one row. */
      type: "image-row"
      /** Total width of the row: number is rem, or any CSS width. Defaults to 100%. */
      size?: number | string
      images: BioImage[]
    }

export const bio: { short: string[]; long: BioBlock[] } = {
  short: [
    "I'm a student, software developer, an AI engineer, and a builder from Edison Academy Magnet School. I've built AI agents, full-stack applications, robots, and aerospace hardware, and I do computational research on the side.",
    "I've participated in hackathons all over the globe and have been fortunate enough to meet and work with some very talented people.",
    // "Building and learning is my way  of life, whether it's coding, designing a plane, creating AI bots, or orchestrating a whole class of students into building something in the span of a weekend.",
    "When I'm not building, I'm flying as a student pilot, listening to music, or [off to somewhere new for work](/travel)."
  ],
  long: [
    "Big Hero 6 has been one of my favorite films for as long as I can remember. Specifically, I loved the Nerd Lab, where a bunch of people with different interests could come together, experiment, and build things. ",
    {
      type: "video",
      embedUrl: "https://www.youtube-nocookie.com/embed/ST_qCkfX5C8",
      title: "Big Hero 6 (2014) - The Nerd Lab Scene",
      spoiler: "Watch the Nerd Lab scene from Big Hero 6", // dont include Spoilers: 
    },
    "My own introduction to engineering was a little less futuristic. A spaghetti bridge. I was obsessed with predicting load paths, and how i could hold more weight. In the end, it held 16 pounds, an incredible achievment to my tiny brain.",
    {
      type: "image-row",
      // size: 30, // optional overall row width in rem; defaults to 100%
      images: [
        {
          src: bridgeImage,
          alt: "A spaghetti bridge: made with spaghetti, and glue",
          // caption: "The spaghetti bridge, mid-build.",
          size: 1.5, // width share within the row
        },
        {
          src: warrenTrussImage,
          alt: "A Warren truss diagram annotated with applied loads and member forces in kilonewtons",
          size: 1,
        },
      ],
    },
    "After that, my dad began teaching me to code. After learning the basics, I quickly outgrew his Python skills and began developing projects on my own.",
    "Attending my first hackathon was life changing. Not only did little me find them fun, but hackathons really pushed me to learn new technologies and build for the web",
    "I started getting really into web development. I built websites, APIs, and eventually started developing full-stack applications. I've made so many I wouldn't even know what to showcase anymore. So, instead, here's [my GitHub](https://github.com/ved-patel226). It's probably the best place to see what I've been working on.",
    "Following the release of ChatGPT, I become hyperinterested in intellegent machines. At first, I was interested in using AI for something I already enjoyed: video games. I started watching YouTube tutorials on reinforcement learning and, despite not having taken Linear Algebra (or even knowing what I was getting myself into), began training my own models.",
    "Those were my first agents. Somewhere along the way, I fell in love with teaching machines to be better than me.",
    {
      type: "image-row",
      images: [
        {
          src: marioGif,
          alt: "An AI agent playing Super Mario Bros. on World 1-1",
          size: 1,
        },
        {
          src: carRacingVideo,
          alt: "A car-racing agent driving around a track in a driving simulator",
          kind: "video",
          size: 1.4,
        },
      ],
    },
    "Eventually, though, I stopped playing video games as much, and my interest in AI started moving beyond reinforcement learning. I discovered the world of Art and AI. Initially, it sounded contradictory. ",
    "That curiosity eventually led me to Professor Ahmed Elgammal at Rutgers, where I got to work on an extension to Beethoven X, a project focused on AI-generated music.",
    {
      type: "video",
      embedUrl: "https://www.youtube-nocookie.com/embed/Rvj3Oblscqw",
      title: "Beethoven X: The AI Project: Complete (Bonn Orchestra)",
      spoiler: "Listen to Beethoven X!",
    },
    "More recently, I've been spending a lot of time building Journee. The idea is to use autonomous browser agents to navigate websites like real customers, identify points of friction, and help businesses understand what they could improve. It's one of the more ambitious things I've taken on, and there's still a lot I want to do with it.",

    {
      type: "image-row",
      images: [
        {
          src: rcPlaneImage,
          alt: "CAD model of a Y+One, a 5ft long RC plane",
          size: 1,
        },
        {
          src: stemRacingImage,
          alt: "CAD side view of our STEM Racing car for 26-27 USA Nationals",
          size: 1.5,
        },
      ],
    },
    "I'm still doing pretty much the same thing, just with a lot more tools at my disposal. I'm studying computer science and engineering, working on AI research, designing things in CAD, building software, and getting involved in projects that I probably wouldn't have imagined a few years ago. I tend to have more ideas than time to build them, which has never really stopped me from trying."
  ],
}

export type Highlight = {
  title: string
  /** Short right-aligned tag: a category, year, or result. */
  tag: string
  /** Optional link; the row is plain text without one. */
  href?: string
}

// Three sections on the home page, each laid out differently.
// Projects: cards. Achievements: label + line. Hackathons: grouped by year.
export type Project = {
  name: string
  blurb: string
  tag: string
  href?: string
  /** Optional picture. Logos use fit "contain"; photos and renders fill the frame. */
  image?: { src: string; alt: string; fit?: "cover" | "contain" }
  /** Text wordmark shown in the picture frame when there is no image file. */
  wordmark?: string
}

export type Achievement = {
  /** Short category shown in the left column. */
  label: string
  text: string
}

export type HackathonEntry = {
  year: number
  name: string
  /** Placing or award, shown after the name. */
  result?: string
  /** Month and/or place, shown on the right. */
  when?: string
}

export const projects: Project[] = [
  {
    name: "Journee",
    blurb: "AI customers that test your website and show you where they bail.",
    tag: "Web",
    href: "https://runjournee.com",
    wordmark: "journee.",
  },
  {
    name: "TrackMania AI",
    blurb: "A QR-DQN agent that learns to drive Trackmania. It beat the 2019 and 2020 human world records.",
    tag: "PyTorch",
    href: "https://github.com/ved-patel226/tmnf-ai",
    image: { src: trackmaniaImage, alt: "A kart at the start line of a TrackMania United track" },
  },
  {
    name: "CollisionSense",
    blurb: "Tracks every car in street video and scores how likely each is to hit you.",
    tag: "Vision",
    href: "https://github.com/ved-patel226/CollisionSense",
    image: { src: collisionImage, alt: "A New York street with detected cars boxed and labelled with collision risk percentages" },
  },
  {
    name: "RCSS",
    blurb: "CSS with Rust syntax. Nesting, variables and functions, compiled in about 500µs.",
    tag: "Rust",
    href: "https://github.com/ved-patel226/RCSS",
    image: { src: rcssImage, alt: "RCSS logo", fit: "contain" },
  },
  {
    name: "PAY-ME-BACK",
    blurb: "Splits the dinner bill, then DMs your friends until they pay.",
    tag: "Web",
    href: "https://github.com/ved-patel226/PAY-ME-BACK",
    image: { src: payMeBackImage, alt: "PAY-ME-BACK logo, a ring of dollar bills", fit: "contain" },
  },
  {
    name: "Autonomous First Stage Booster Landing",
    blurb: "A Python autopilot that lands a Falcon 9 booster in Kerbal Space Program.",
    tag: "Python",
    href: "https://github.com/ved-patel226/KSP_SPACEX_LANDING",
    image: { src: boosterImage, alt: "A Falcon 9-style first stage booster against a black sky in Kerbal Space Program" },
  },
  {
    name: "AssettoCorsaRL",
    blurb: "A reinforcement learning agent that learned to race, then moved into Assetto Corsa.",
    tag: "PyTorch",
    href: "https://github.com/ved-patel226/AssettoCorsaRL",
    image: { src: assettoImage, alt: "The agent’s open-wheel car taking a corner in Assetto Corsa" },
  },
  {
    name: "Orbitron v2",
    blurb: "A working restoration of The Orbitron, the atomic orbital gallery, rebuilt from the Internet Archive.",
    tag: "Web",
    href: "https://ved-patel226.github.io/orbitron-v2/",
    image: { src: orbitronImage, alt: "A dot-density plot of a 6d orbital, white and red dots on black" },
  },
  {
    name: "Liveify",
    blurb: "A transformer that turns studio recordings into live-concert audio.",
    tag: "Audio",
    href: "https://github.com/ved-patel226/Liveify",
    image: { src: liveifyImage, alt: "A mel spectrogram of music in purple and orange on black" },
  },
  {
    name: "MadMoneyAI",
    blurb: "Summarizes Jim Cramer's Mad Money into buy, hold and sell calls, using only local models.",
    tag: "AI",
    href: "https://github.com/ved-patel226/MadMoneyAI",
    image: { src: madmoneyImage, alt: "A MadMoneyAI stock card showing AAPL with a Hold rating and a price chart" },
  },
  {
    name: "Y+One",
    blurb: "A 60 inch RC airliner with slotted flaps, designed in Onshape and tested in Ansys.",
    tag: "Aerospace",
    href: "https://github.com/ved-patel226/YPlus-One",
    image: { src: rcPlaneImage, alt: "CAD model of the Y+One, a 5ft RC plane" },
  },
  {
    name: "Panamora-1",
    blurb: "A $300 VR headset with 6DOF tracking and a custom PCB.",
    tag: "Hardware",
    href: "https://github.com/ved-patel226/Panamora-1",
    image: { src: panamoraImage, alt: "Render of the Panamora-1 VR headset, a yellow front plate with a P1 mark" },
  },
]

export const achievements: Achievement[] = [
  { label: "Racing", text: "Prowler Racing, NJ State Champions in STEM Racing (design lead)" },
  { label: "Research", text: "AI music generation with Prof. Ahmed Elgammal at Rutgers" },
  { label: "Robotics", text: "FIRST Tech Challenge team #24536, programmer" },
  { label: "Rocketry", text: "American Rocketry Challenge team member" },
  { label: "Teaching", text: "CodeWiz, teaching robotics to kids" },
  { label: "Certified", text: "PCEP and PCAP Python certifications" },
]

export const hackathons: HackathonEntry[] = [
  { year: 2026, name: "Expedition", when: "Dec, Galway" },
  { year: 2026, name: "Macondo", result: "2nd overall", when: "Aug, Bogotá" },
  { year: 2026, name: "HCTG", when: "May, New York" },
  { year: 2026, name: "MakeNJIT", result: "Top 9", when: "Apr, Newark" },
  { year: 2025, name: "HackJPS", result: "Best Use of AI/ML" },
  { year: 2025, name: "HackEHS", result: "2nd", when: "Feb" },
  { year: 2024, name: "HackJPS", result: "Best Industry Hack" },
  { year: 2024, name: "HackEHS", result: "3rd" },
  { year: 2024, name: "Soario AI Apps for Impact", when: "Sep, Online" },
  { year: 2024, name: "DevClash" },
  { year: 2024, name: "WorthyHacks", when: "Online" },
]

// ---------------------------------------------------------------------------
// Travel ("Where work has taken me?") — the /travel page.
// Web-sized copies live in public/travel/; originals are in photos-src/.
// ---------------------------------------------------------------------------

export type TravelPhoto = {
  /** 800px-wide copy, used for the small grid images. */
  src: string
  /** 1600px-wide copy, used in the enlarged view. */
  srcLarge: string
  srcSet: string
  /** Intrinsic size of the 1600px copy, so the browser can reserve space. */
  width: number
  height: number
  alt: string
  /** A short, playful caption shown under the hackathon name. */
  title: string
  place: string
  /** Leave empty when unknown; the caption then shows only the place. */
  date: string
  /** Why the trip happened: shown as the big caption text, with the place
   *  and date beneath it. */
  event: TravelEvent
}

export type TravelEvent = {
  name: string
  /** Optional result, shown as a small line under the place. */
  award?: string
}

function photo(
  name: string,
  width: number,
  height: number,
  alt: string,
  title: string,
  place: string,
  date: string,
  event: TravelEvent,
): TravelPhoto {
  const small = `/travel/${name}-800.jpg`
  const large = `/travel/${name}-1600.jpg`
  return { src: small, srcLarge: large, srcSet: `${small} 800w, ${large} 1600w`, width, height, alt, title, place, date, event }
}

const PROTOTYPE: TravelEvent = { name: "Prototype" }
const MACONDO: TravelEvent = { name: "Macondo" }
const HACKCLUB_GAME: TravelEvent = { name: "Hack Club: The Game" }
const EXPEDITION: TravelEvent = { name: "Expedition" }
const FLIGHT: TravelEvent = { name: "Flight training" }

// The grid reads left to right, top to bottom, five cells per row.
// `null` leaves an empty cell so the photos can breathe, like a checkerboard.
export const travel: (TravelPhoto | null)[] = [
  photo(
    "robot-arm",
    900,
    1600,
    "A black robotic arm reaching over a yellow cardboard arena with a small black piece on it, on a workshop table",
    "A robot arm sizing up the arena",
    "San Jose, California",
    "December 2025",
    PROTOTYPE,
  ),
  photo(
    "bogota-flags",
    900,
    1600,
    "Colombian flags hanging from white poles on a tree-lined street in Bogotá",
    "Colombian flags lining a Bogotá street",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
  photo(
    "plane",
    1200,
    1600,
    "A small green and silver light aircraft on the runway at Somerset Airport under a wide, pale sky",
    "On the runway at Somerset Airport",
    "Bedminster, New Jersey",
    "December 2026",
    FLIGHT,
  ),
  photo(
    "dublin-street",
    1200,
    1600,
    "A pedestrian street lined with brick buildings and a SPAR shop on an overcast day in Dublin",
    "A grey December street in Dublin",
    "Dublin, Ireland",
    "December 2026",
    EXPEDITION,
  ),
  photo(
    "john-cohn-santa",
    1200,
    1600,
    "John Cohn dressed as Santa, with a light-up hat and round glasses, smiling at the hackathon",
    "John Cohn dressed as Santa",
    "San Jose, California",
    "December 2025",
    PROTOTYPE,
  ),
  photo(
    "liberty",
    1200,
    1600,
    "The Statue of Liberty on its pedestal across blue water under a clear sky",
    "The Statue of Liberty across the harbor",
    "New York, New York",
    "November 2026",
    HACKCLUB_GAME,
  ),
  null,
  photo(
    "prototype-workshop",
    1600,
    1200,
    "A long workbench lined with small robotic arms in a warehouse workshop, beside shelves stacked with board games",
    "A workbench of 3d printers",
    "San Jose, California",
    "December 2025",
    PROTOTYPE,
  ),
  null,
  photo(
    "times-square",
    1200,
    1600,
    "A red-lit face on a billboard above the crowd at Times Square",
    "A glowing billboard over Times Square",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  photo(
    "bogota-garden",
    1200,
    1600,
    "Curving brick steps through a lush terraced garden",
    "Brick steps winding through a terraced garden",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
  photo(
    "dublin-gpo",
    1200,
    1600,
    "People crossing the street in front of the columned General Post Office in Dublin",
    "Crossing in front of Dublin’s General Post Office",
    "Dublin, Ireland",
    "December 2026",
    EXPEDITION,
  ),
  photo(
    "nyt-building",
    1200,
    1600,
    "Looking up at the New York Times Building, its name across the facade, with yellow cabs on the street below",
    "Looking up at the New York Times Building",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  null,
  photo(
    "bogota-hills",
    1200,
    1600,
    "Red-brick apartment blocks stepping up a green hillside in Bogotá",
    "Brick apartment blocks climbing a Bogotá hillside",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
  photo(
    "times-square-wax",
    1600,
    1200,
    "A wax figure of Dwayne Johnson in a blue suit in front of a One Way sign and a New York sign",
    "Dwayne Johnson in wax, Times Square",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  null,
  photo(
    "galway-dusk",
    1600,
    1200,
    "A promenade wall and the sea at dusk in Salthill, Galway, with street lamps coming on",
    "Dusk on the Salthill promenade",
    "Galway, Ireland",
    "December 2026",
    EXPEDITION,
  ),
  null,
  null,
  null,
  photo(
    "times-square-crowd",
    1600,
    1200,
    "Crowds, hot dog carts and towering billboards in Times Square on a grey day",
    "Hot dog carts and billboards in Times Square",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  null,
]
