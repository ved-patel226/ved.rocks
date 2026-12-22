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
import madmoneyLoadingImage from "./assets/project-madmoney-loading.jpg"
import yoneWiringImage from "./assets/project-yone-wiring.jpg"
import yoneFieldImage from "./assets/project-yone-field.jpg"
import panamoraPcbImage from "./assets/project-panamora-pcb.jpg"
import panamoraWideImage from "./assets/project-panamora-wide.jpg"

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
  /** Longer description shown in the expanded view, one string per paragraph. */
  details?: string[]
  /** Short label/value pairs, e.g. stack or specs. */
  facts?: { label: string; value: string }[]
  /** Extra pictures shown under the main one in the expanded view. */
  gallery?: { src: string; alt: string }[]
  /** Text for the outbound link in the expanded view. */
  linkLabel?: string
  /** Optional GitHub repo, shown alongside `href` when that points elsewhere. */
  githubHref?: string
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
    details: [
      "Journee sends AI customers through your website. Each one tries to get something done, and Journee records where they get confused, stall or leave.",
      "The point is to find the friction before real visitors do.",
    ],
    facts: [
      { label: "Type", value: "Web app" },
    ],
    linkLabel: "Visit runjournee.com",
  },
  {
    name: "TrackMania AI",
    blurb: "A QR-DQN agent that learns to drive Trackmania. It beat the 2019 and 2020 human world records.",
    tag: "PyTorch",
    href: "https://github.com/ved-patel226/tmnf-ai",
    image: { src: trackmaniaImage, alt: "A kart at the start line of a TrackMania United track" },
    details: [
      "An agent that drives Trackmania from the screen alone, through the TMInterface plugin at 30 FPS. It sees a 120×90 grayscale frame plus speed, yaw and velocity, and picks one of six discrete steering and throttle actions.",
      "Training uses QR-DQN from sb3-contrib on 4 parallel game instances, with a 700k-transition replay buffer, discount $\\gamma = 0.995$ and a learning rate decayed linearly from $10^{-3}$ to $5 \\times 10^{-5}$. A custom CNN with one spatial-attention layer feeds a 1000×600 MLP head.",
      "QR-DQN learns the return distribution $Z(s,a)$ as $N = 50$ quantiles $\\theta_i$, trained with a quantile Huber loss, and acts on $Q(s,a) = \\frac{1}{N} \\sum_i \\theta_i(s,a)$. Each step's reward is $r_t = (p_t - 2.5)/50$ for track progress $p_t$, with $0.95$ for finishing and $-0.45$ for a crash. It beat the 2019 and 2020 human world records.",
    ],
    facts: [
      { label: "Model", value: "QR-DQN, 50 quantiles" },
      { label: "Input", value: "Frame, speed, yaw, velocity" },
      { label: "Stack", value: "PyTorch, Stable-Baselines3, TMInterface, W&B" },
    ],
  },
  {
    name: "CollisionSense",
    blurb: "Tracks every car in street video and scores how likely each is to hit you.",
    tag: "Vision",
    href: "https://github.com/ved-patel226/CollisionSense",
    image: { src: collisionImage, alt: "A New York street with detected cars boxed and labelled with collision risk percentages" },
    details: [
      "The detector is YOLO11n, Ultralytics' smallest YOLOv11 model, fine-tuned for 50 epochs on my RTX 4060 using BDD100K driving footage. It finds six classes: car, person, bus, truck, bike and train. Ultralytics' built-in tracker keeps an ID on each object from frame to frame.",
      "Distance comes from geometry, not a depth network. Each box width is compared against a known 1.8 m car width with similar triangles, which gives every object an x/z position relative to the camera. Differencing positions between frames gives its velocity.",
      "From that, a risk score from 0 to 100 blends distance, time to collision, closest future approach and stopping distance, and discounts objects moving across your path instead of toward it. The result is drawn on the video as a box and a percentage.",
    ],
    facts: [
      { label: "Model", value: "YOLO11n, fine-tuned" },
      { label: "Dataset", value: "BDD100K" },
      { label: "Stack", value: "Python, PyTorch, Ultralytics, OpenCV, ONNX, Rust" },
    ],
  },
  {
    name: "RCSS",
    blurb: "CSS with Rust syntax. Nesting, variables and functions, compiled in about 500µs.",
    tag: "Rust",
    href: "https://github.com/ved-patel226/RCSS",
    image: { src: rcssImage, alt: "RCSS logo", fit: "contain" },
    details: [
      "RCSS is a compiler, written in Rust, for a CSS dialect with Rust-style syntax. A PEG grammar in pest parses `let` variables, `fn` mixins, `use` module imports, SASS-style nesting with `&`, media queries and keyframes.",
      "Each construct has its own pass in the compiler, for variables, functions, imports, media queries and keyframes, and the output is plain CSS. A typical stylesheet compiles in about 500µs.",
      "The CLI is built with clap and watches a folder recursively with notify, recompiling files as they change. It is published on crates.io as rcss-css, and a VS Code extension adds syntax highlighting.",
    ],
    facts: [
      { label: "Language", value: "Rust" },
      { label: "Parser", value: "pest PEG grammar" },
      { label: "Package", value: "rcss-css on crates.io" },
    ],
    linkLabel: "View on GitHub",
  },
  {
    name: "PAY-ME-BACK",
    blurb: "Splits the dinner bill, then DMs your friends until they pay.",
    tag: "Web",
    href: "https://github.com/ved-patel226/PAY-ME-BACK",
    image: { src: payMeBackImage, alt: "PAY-ME-BACK logo, a ring of dollar bills", fit: "contain" },
    details: [
      "The host photographs the receipt and a local vision model, Qwen 3.5 9B served through LM Studio, returns it as JSON. A Zod schema validates it into items, tax, tip and total, so each share is exact. Friends join through a link and connect their Instagram.",
      "A separate Node and TypeScript service runs one agent per receipt. It DMs unpaid friends through the Instagram Graph API on a timer. A local LLM writes each message through LM Studio's OpenAI-compatible endpoint, and a template replaces it if the amount is wrong.",
      "Replies arrive on an Instagram webhook and go to a tool-calling loop. It can pull up the receipt, pause reminders when someone says they paid, or escalate early after repeated excuses. The web app is a Next.js PWA on MongoDB.",
    ],
    facts: [
      { label: "Agent", value: "Tool-calling LLM loop, prompts in PROMPT.md" },
      { label: "Models", value: "Local only: Qwen 3.5 9B vision via LM Studio" },
      { label: "Stack", value: "Next.js, TypeScript, MongoDB, Instagram Graph API" },
    ],
  },
  {
    name: "Autonomous First Stage Booster Landing",
    blurb: "A Python autopilot that lands a Falcon 9 booster in Kerbal Space Program.",
    tag: "Python",
    href: "https://github.com/ved-patel226/KSP_SPACEX_LANDING",
    image: { src: boosterImage, alt: "A Falcon 9-style first stage booster against a black sky in Kerbal Space Program" },
    details: [
      "A Python autopilot that flies a Falcon 9-style first stage from orbit back to the KSC pad with no human input. It drives the game through kRPC's SpaceCenter API, reading terrain altitude, vertical speed and orbit, and commanding throttle, SAS, RCS and maneuver nodes.",
      "Targeting samples the orbit with `orbit.position_at()` at 720 points, finds the one nearest the pad, and halves the time step to refine it to within 1 s. Retrograde maneuver nodes start at half the burn time $t_b = \\Delta v \\, m / F$, and a hill climb in 50 m/s steps keeps only burns that shrink the miss distance.",
      "The landing burn starts at 10 km. A 100 Hz proportional controller tracks a target speed $v^* = v_0 \\, h / h_0$ with throttle $\\mathrm{clip}(K_p (v - v^*), 0, 1)$. The gain steps up near the ground, and the engine cuts at 10 m, after SAS switches from surface-retrograde to stability assist at 150 m.",
    ],
    facts: [
      { label: "Control", value: "kRPC, SpaceCenter API, SAS and maneuver nodes" },
      { label: "Guidance", value: "Closest-pass search, hill-climb burn, gain-scheduled P controller" },
      { label: "Stack", value: "Python, kRPC, Rich, Kerbal Space Program" },
    ],
  },
  {
    name: "AssettoCorsaRL",
    blurb: "A reinforcement learning agent that learned to race, then moved into Assetto Corsa.",
    tag: "PyTorch",
    href: "https://github.com/ved-patel226/AssettoCorsaRL",
    image: { src: assettoImage, alt: "The agent’s open-wheel car taking a corner in Assetto Corsa" },
    details: [
      "Reinforcement learning for Assetto Corsa in three stages: train Soft Actor-Critic on the 2D CarRacing environment, port it to the game, then run full races. It is built on TorchRL with twin critics and a TanhNormal policy that maximizes $\\mathbb{E}[\\sum_t r_t + \\alpha \\mathcal{H}(\\pi(\\cdot|s_t))]$, with $\\gamma = 0.99$, $\\tau = 0.05$ and a learned $\\alpha$ starting at $0.2$.",
      "Pixels are compressed by a convolutional VAE in PyTorch Lightning, with a 32-dimensional latent $z$. It minimizes reconstruction loss plus $\\beta \\, D_{KL}(q(z|x) \\| \\mathcal{N}(0, I))$ and an LPIPS perceptual loss. Its encoder is loaded into the actor and critics as a trainable feature extractor.",
      "In the game, a custom Gymnasium environment gets telemetry as JSON over UDP and drives a virtual Xbox 360 gamepad through ViGEm. Reward is $r = 0.01 \\, T_a + 1.0 \\, \\Delta s + 0.1 \\, \\Delta v$, with $T_a$ the action length in ms, $\\Delta s$ the metres gained along a recorded racing line and $\\Delta v$ the speed change in mph.",
    ],
    facts: [
      { label: "Algorithm", value: "Soft Actor-Critic with prioritized replay" },
      { label: "Perception", value: "Conv VAE, 32-d latent, LPIPS loss" },
      { label: "Stack", value: "PyTorch, TorchRL, Lightning, Gymnasium, W&B, ViGEm" },
    ],
  },
  {
    name: "Orbitron v2",
    blurb: "A working restoration of The Orbitron, the atomic orbital gallery, rebuilt from the Internet Archive.",
    tag: "Web",
    href: "https://ved-patel226.github.io/orbitron-v2/",
    image: { src: orbitronImage, alt: "A dot-density plot of a 6d orbital, white and red dots on black" },
    details: [
      "The Orbitron was Prof. Mark Winter's gallery of 28 hydrogen-like atomic orbitals at the University of Sheffield. The original site is now suspended, so I rebuilt it as a static site from Wayback Machine captures, 314 files mirrored as raw bytes by script and served on GitHub Pages.",
      "Where the archive had no data, I regenerated 57 `.xyz` dot-density files by Monte Carlo sampling hydrogenic $|\\psi|^2$, and labelled every one as reconstructed. All original points match the sign of the analytic wavefunction. The content is © Prof. Winter, so this is a preservation mirror.",
    ],
    facts: [
      { label: "Type", value: "Static site, JSmol 3D viewer" },
      { label: "Recovery", value: "Wayback Machine, Python scripts" },
      { label: "Hosting", value: "GitHub Pages" },
    ],
    linkLabel: "Open the restoration",
    githubHref: "https://github.com/ved-patel226/orbitron-v2",
  },
  {
    name: "Liveify",
    blurb: "A transformer that turns studio recordings into live-concert audio.",
    tag: "Audio",
    href: "https://github.com/ved-patel226/Liveify",
    image: { src: liveifyImage, alt: "A mel spectrogram of music in purple and orange on black" },
    details: [
      "A model that turns studio recordings into live-performance audio, in the spirit of The Weeknd's Live at SoFi Stadium. It trains on aligned studio and live pairs from a Hugging Face dataset, gathered with yt-dlp and cut into 0.5 s segments with 75% overlap.",
      "The first version treated mel-spectrograms as images, with a ViT-style encoder on 16×16 patches and a bidirectional GRU. The current one works on Meta's EnCodec latents $z \\in \\mathbb{R}^{128 \\times T}$ (24 kHz, 6 kbps). An 8-layer transformer with rotary embeddings predicts $\\hat{z}_{live} = z_{studio} + f_\\theta(z_{past}, z_{studio}, z_{future})$, a residual starting at zero.",
      "Training runs in PyTorch Lightning with $\\mathcal{L} = \\lVert \\hat{z} - z \\rVert_1 + 0.1 \\, (1 - \\cos(\\hat{z}, z)) + 0.1 \\, \\mathcal{L}_{STFT}$. The last term is a multi-scale STFT loss on the decoded audio. It uses gradient accumulation, and sweeps are tracked in Weights & Biases.",
    ],
    facts: [
      { label: "Input", value: "EnCodec latents, 24 kHz" },
      { label: "Model", value: "8-layer transformer, RoPE" },
      { label: "Stack", value: "PyTorch Lightning, EnCodec, W&B" },
    ],
  },
  {
    name: "MadMoneyAI",
    blurb: "Summarizes Jim Cramer's Mad Money into buy, hold and sell calls, using only local models.",
    tag: "AI",
    href: "https://github.com/ved-patel226/MadMoneyAI",
    image: { src: madmoneyImage, alt: "A MadMoneyAI stock card showing AAPL with a Hold rating and a price chart" },
    details: [
      "A summarizer for Jim Cramer's Mad Money that makes a card per stock with a buy, hold or sell call, a price chart and a short rationale. A pipeline downloads the latest episode's audio with pytubefix, converts it to WAV with pydub and cuts it into segments.",
      "Each segment is transcribed locally with OpenAI's Whisper (medium). Qwen 2.5, served by Ollama, reads the transcript and returns JSON of ticker, call and reason, told to use only the transcript.",
      "Results are stored in MongoDB behind a Python backend with Google sign-in and shown in a React client styled with Tailwind and DaisyUI.",
    ],
    facts: [
      { label: "Client", value: "React, Tailwind, DaisyUI" },
      { label: "Server", value: "Python, MongoDB" },
      { label: "Models", value: "Whisper medium, Qwen 2.5 via Ollama" },
    ],
    gallery: [
      { src: madmoneyLoadingImage, alt: "The MadMoneyAI progress screen at 20 percent" },
    ],
  },
  {
    name: "Y+One",
    blurb: "A 60 inch RC airliner with slotted flaps, designed in Onshape and tested in Ansys.",
    tag: "Aerospace",
    href: "https://github.com/ved-patel226/YPlus-One",
    image: { src: rcPlaneImage, alt: "CAD model of the Y+One, a 5ft RC plane" },
    details: [
      "A custom 60 inch RC airliner with twin 70 mm EDF engines and a slotted-flap wing, designed in Onshape. The wing is built from bulkheads and carbon fiber rods, and the fuselage is 1/32 inch balsa skin over 1/8 inch stringers.",
      "CFD in Ansys Discovery chose the flap angles, $\\delta_f = 25^\\circ$ for landing and $5^\\circ$ for takeoff, and the ailerons move $\\delta_a = \\pm 25^\\circ$. It puts cruise thrust at about $17\\,\\mathrm{N}$. One EDF is rated $T_1 = 2.5\\,\\mathrm{kg} \\times g \\approx 24.5\\,\\mathrm{N}$, so on paper one engine is enough. Static thrust tests will check it.",
      "Each Freewing 2210 kV motor on 6S ($22.2\\,\\mathrm{V}$ nominal) should spin near $n \\approx K_v V \\approx 49{,}000\\,\\mathrm{rpm}$ unloaded, behind a 100A ESC. The repo has a wiring diagram, a bill of materials (about $507) and a build log. CAD and CFD are done. Printing and the maiden flight are still ahead.",
    ],
    facts: [
      { label: "Propulsion", value: "2× Freewing 70 mm EDF, 6S" },
      { label: "CAD", value: "Onshape" },
      { label: "CFD", value: "Ansys Discovery" },
    ],
    gallery: [
      { src: yoneFieldImage, alt: "The Y+One rendered on a grass field" },
      { src: yoneWiringImage, alt: "Wiring diagram for the Y+One" },
    ],
  },
  {
    name: "Panamora-1",
    blurb: "A $300 VR headset with 6DOF tracking and a custom PCB.",
    tag: "Hardware",
    href: "https://github.com/ved-patel226/Panamora-1",
    image: { src: panamoraImage, alt: "Render of the Panamora-1 VR headset, a yellow front plate with a P1 mark" },
    details: [
      "A VR headset built for about $300, with every part and CAD file in the repo. Each eye has a 1440×1440 120 Hz LCD viewed through Meta Quest 2 lenses, mounted on 5 mm aluminium rods in a 3D-printed frame with heat-set M3 inserts.",
      "Tracking is 6DOF: three 850 nm IR LEDs on the cap are seen by a webcam, and a 9DoF Adafruit IMU adds orientation. A XIAO ESP32-S3 runs the custom firmware that handles the tracking data and talks to the computer over USB-C.",
      "The ESP32, IMU, LED outputs with 150 Ω resistors and the display connections sit on a custom PCB designed in KiCad. It replaces loose wiring and keeps the electronics small enough to fit on the front of the headset.",
    ],
    facts: [
      { label: "Display", value: "1440×1440, 120Hz per eye" },
      { label: "Tracking", value: "6DOF, IR LEDs + webcam + 9DoF IMU" },
      { label: "Board", value: "Custom ESP32-S3 PCB, KiCad" },
    ],
    gallery: [
      { src: panamoraWideImage, alt: "The Panamora-1 headset" },
      { src: panamoraPcbImage, alt: "The Panamora-1 custom PCB" },
    ],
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
  { year: 2025, name: "HackJPS", result: "Best Use of AI/ML", when: "Jun" },
  { year: 2025, name: "HackEHS", result: "2nd", when: "Feb" },
  { year: 2024, name: "WorthyHacks", when: "Sep" },
  { year: 2024, name: "Soario AI Apps for Impact", when: "Sep" },
  { year: 2024, name: "HackJPS", result: "Best Industry Hack", when: "Jun" },
  { year: 2024, name: "HackEHS", result: "3rd", when: "Feb" },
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
    "times-square-wax",
    1600,
    1200,
    "A wax figure of Dwayne Johnson in a blue suit in front of a One Way sign and a New York sign",
    "Dwayne Johnson in wax, Times Square",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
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
    "galway-window",
    1200,
    1600,
    "A view through a cafe window of a small courtyard with a lawn, brick paths, lamp posts and rows of townhouses in Galway, with fake plants on the sill",
    "A Galway courtyard through the window",
    "Galway, Ireland",
    "December 2026",
    EXPEDITION,
  ),
  photo(
    "bogota-monserrate-view",
    1600,
    1200,
    "Green, cloud-capped Andes mountains rising behind a red-roofed visitor building and a small stone crucifix at Monserrate",
    "The Andes from Monserrate",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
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
  photo(
    "nyc-subway",
    1200,
    1600,
    "Commuters with backpacks walking along a yellow-edged subway platform beside the tracks",
    "Rush hour on the subway platform",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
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
    "dublin-croke-park",
    1200,
    1600,
    "Looking down from an upper tier at the green pitch and blue stands of an empty stadium in Dublin",
    "An empty Croke Park from the stands",
    "Dublin, Ireland",
    "December 2026",
    EXPEDITION,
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
    "nyt-building",
    1200,
    1600,
    "Looking up at the New York Times Building, its name across the facade, with yellow cabs on the street below",
    "Looking up at the New York Times Building",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  photo(
    "nyc-rain-msg",
    1600,
    1200,
    "Pedestrians under umbrellas cross a wet street in front of a McDonald's, with Madison Square Garden rising behind them on a grey day",
    "Umbrellas out near Madison Square Garden",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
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
    "bogota-andino",
    1200,
    1600,
    "The wood-slatted facade of the Centro Andino shopping center in Bogotá, with Boss and Le Coq Sportif signs and pedestrians on a brick plaza",
    "Brick plaza outside Centro Andino",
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
    "dublin-drumcondra",
    1200,
    1600,
    "A leafy residential street in Dublin with parked cars, brick terraced houses and autumn leaves on the pavement under an overcast sky",
    "Autumn leaves on a Dublin side street",
    "Dublin, Ireland",
    "December 2026",
    EXPEDITION,
  ),
  null,
  null,
  photo(
    "nyc-86th-street",
    1200,
    1600,
    "A tree-lined Upper West Side street seen from a sidewalk cafe table, with a red SUV and a yellow bus on the road and the 86th Street cinema marquee ahead",
    "Lunch seat on 86th Street",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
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
  null,
  photo(
    "nyc-psg-store",
    719,
    1600,
    "The blue storefront of the Paris Saint-Germain store in New York, with the club crest and a window display of players",
    "Paris Saint-Germain, New York edition",
    "New York, New York",
    "May 2026",
    HACKCLUB_GAME,
  ),
  photo(
    "bogota-monserrate-arch",
    1200,
    1600,
    "A whitewashed stone arch draped in ivy frames a cobbled path, visitors and distant blue mountains at Monserrate",
    "Ivy arch on the way up Monserrate",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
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
  photo(
    "bogota-tiramisu",
    1200,
    1600,
    "A glass of tiramisu dusted with cocoa on a white plate with two spoons, on a wooden bench",
    "Tiramisu on a wooden bench",
    "Bogotá, Colombia",
    "August 2026",
    MACONDO,
  ),
  null,
  null,
  null,
]
