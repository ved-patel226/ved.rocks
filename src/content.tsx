// ---------------------------------------------------------------------------
// Everything you'll want to edit lives here.
// The bio, notes, posts and travel photos are starter content — swap in your own.
// ---------------------------------------------------------------------------

export const site = {
  handle: "@ved-patel226",
  // Where clicking the big title takes people.
  titleHref: "https://github.com/ved-patel226",
  titleHrefLabel: "Ved on GitHub",
}

// Paragraphs can be plain strings or JSX, so links like the Travel one work inline.
export const bio = {
  short: [
    "I’m a a developer by craft, engineer by mindset. I build software for the web and write about the craft of making it: the tools, the taste, and the small details that make technology feel good to use.",
    "This site is my corner of the internet: notes I’m thinking through, things I’ve built, and ideas I want to remember. Thanks for stopping by.",
    <>
      I love when work takes me places, and I keep a postcard or two from every trip on my{" "}
      <a href="/travel">Travel</a> page.
    </>,
  ],
  long: [
    "Right now I’m most interested in developer tools, the web platform, and how AI is changing the way we write and learn code. I like small, fast software that does one thing well.",
    "Away from the keyboard I’m usually listening to music, reading, or taking long walks with a podcast in my ears. If anything here resonates, come say hi.",
    <>
      I love when work takes me places — a runway in New Jersey, the hills of Bogotá, a grey
      December week in Dublin. The postcards are on my <a href="/travel">Travel</a> page.
    </>,
  ],
}

export type NoteLink = {
  label: string
  href: string
}

export type PostLink = {
  title: string
  href: string
  date: string
  dateTime: string
}

// Notes are longer-lived pages you can add as you write them.
export const notes: NoteLink[] = [
  { label: "What I believe", href: "/notes/what-i-believe" },
  { label: "How I learn", href: "/notes/how-i-learn" },
  { label: "Developer experience", href: "/notes/developer-experience" },
  { label: "Design details", href: "/notes/design-details" },
  { label: "The web platform", href: "/notes/web-platform" },
  { label: "Tools I reach for", href: "/notes/tools" },
  { label: "Writing as thinking", href: "/notes/writing" },
  { label: "Reading list", href: "/notes/reading-list" },
  { label: "Side projects", href: "/notes/side-projects" },
  { label: "Open source", href: "/notes/open-source" },
]

// Newest first.
export const posts: PostLink[] = [
  { title: "Hello, world", href: "/hello-world", date: "December 2026", dateTime: "2026-12" },
  {
    title: "What I'm learning right now",
    href: "/learning-now",
    date: "November 2026",
    dateTime: "2026-11",
  },
  {
    title: "Small tools, big leverage",
    href: "/small-tools",
    date: "September 2026",
    dateTime: "2026-09",
  },
  { title: "Notes on taste", href: "/taste", date: "July 2026", dateTime: "2026-07" },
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
  title: string
  place: string
  date: string
}

function photo(
  name: string,
  width: number,
  height: number,
  alt: string,
  title: string,
  place: string,
  date: string,
): TravelPhoto {
  const small = `/travel/${name}-800.jpg`
  const large = `/travel/${name}-1600.jpg`
  return { src: small, srcLarge: large, srcSet: `${small} 800w, ${large} 1600w`, width, height, alt, title, place, date }
}

// The grid reads left to right, top to bottom, five cells per row.
// `null` leaves an empty cell so the photos can breathe, like a checkerboard.
export const travel: (TravelPhoto | null)[] = [
  photo(
    "plane",
    1200,
    1600,
    "A small green and silver light aircraft on the runway at Somerset Airport under a wide, pale sky",
    "Somerset Airport",
    "Bedminster, New Jersey",
    "December 2026",
  ),
  photo(
    "metlife-tower",
    1200,
    1600,
    "The Met Life Tower lit up at night against a dark sky",
    "Met Life Tower",
    "New York",
    "November 2025",
  ),
  null,
  photo(
    "times-square",
    1200,
    1600,
    "A red-lit face on a billboard above the crowd at Times Square",
    "Times Square",
    "New York",
    "May 2026",
  ),
  photo(
    "liberty",
    1200,
    1600,
    "The Statue of Liberty on its pedestal across blue water under a clear sky",
    "Statue of Liberty",
    "New York Harbor",
    "November 2026",
  ),

  photo(
    "galway-dusk",
    1600,
    1200,
    "A promenade wall and the sea at dusk in Salthill, Galway, with street lamps coming on",
    "Salthill Promenade",
    "Galway",
    "December 2026",
  ),
  photo(
    "bogota-flags",
    900,
    1600,
    "Colombian flags hanging from white poles on a tree-lined street in Bogotá",
    "Flags on the avenue",
    "Bogotá",
    "August 2026",
  ),
  photo(
    "dublin-gpo",
    1200,
    1600,
    "People crossing the street in front of the columned General Post Office in Dublin",
    "General Post Office",
    "Dublin",
    "December 2026",
  ),
  null,
  photo(
    "bogota-hills",
    1200,
    1600,
    "Red-brick apartment blocks stepping up a green hillside in Bogotá",
    "Hillside apartments",
    "Bogotá",
    "August 2026",
  ),

  null,
  photo(
    "bogota-garden",
    1200,
    1600,
    "Curving brick steps through a lush terraced garden",
    "A garden in La Candelaria",
    "Bogotá",
    "August 2026",
  ),
  null,
  photo(
    "dublin-street",
    1200,
    1600,
    "A pedestrian street lined with brick buildings and a SPAR shop on an overcast day in Dublin",
    "Talbot Street",
    "Dublin",
    "December 2026",
  ),
  null,
]
