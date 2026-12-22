import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BioVideo from "../components/BioVideo";
import MediaLightbox from "../components/MediaLightbox";
import ProjectDialog from "../components/ProjectDialog";
import {
  bio,
  hackathons,
  projects,
  site,
  type BioBlock,
  type BioImage,
} from "../content";

type BioLength = "default" | "long";

const projectSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/\+/g, "-plus-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const PROJECT_PREFIX = "/projects/";

function projectIndexFromPath(): number | null {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (!path.startsWith(PROJECT_PREFIX)) return null;
  const slug = path.slice(PROJECT_PREFIX.length);
  const i = projects.findIndex((p) => projectSlug(p.name) === slug);
  return i === -1 ? null : i;
}

// Turns [label](https://...) inside a paragraph into a real link.
const LINK_PATTERN = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)/g;

function renderParagraph(text: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a
        key={start}
        href={match[2]}
        {...(match[2].startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {match[1]}
      </a>,
    );
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function mediaFromBlocks(blocks: BioBlock[]): BioImage[] {
  return blocks.flatMap((block) => {
    if (typeof block === "string" || block.type === "video") return [];
    return block.type === "image-row" ? block.images : [block];
  });
}

function BioFigure({ image, onOpen }: { image: BioImage; onOpen: () => void }) {
  const media =
    image.kind === "video" ? (
      <video
        src={image.src}
        aria-label={image.alt}
        autoPlay
        loop
        muted
        playsInline
      />
    ) : (
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
    );

  return (
    <figure className="bio-image">
      <button
        type="button"
        className="bio-media-button"
        onClick={onOpen}
        aria-label={`Open larger view: ${image.caption ?? image.alt}`}
      >
        {media}
      </button>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

// Pins the Projects section while the page scrolls, and slides the row of
// cards sideways in step with it. Falls back to a plain scrolling row when the
// visitor prefers reduced motion.
function ProjectsScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(
    () => window.matchMedia("(max-width: 639px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setMobile(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setDistance(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: outer,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  const heading = <h2 id="projects-heading">Projects</h2>;

  if (mobile) {
    return (
      <>
        {heading}
        <div className="project-grid is-stack">{children}</div>
      </>
    );
  }

  if (reduce) {
    return (
      <>
        {heading}
        <div className="project-grid is-static">{children}</div>
      </>
    );
  }

  return (
    <div
      ref={outer}
      className="projects-scroll"
      style={{ height: height || undefined }}
    >
      <div className="projects-sticky">
        {heading}
        <motion.div ref={track} className="project-grid" style={{ x }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [bioLength, setBioLength] = useState<BioLength>("default");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openProject, setOpenProject] = useState<number | null>(projectIndexFromPath);

  // Each project lives at /projects/<slug>; closing returns to "/".
  const showProject = (i: number | null) => {
    const target = i === null ? "/" : PROJECT_PREFIX + projectSlug(projects[i].name);
    if (window.location.pathname !== target) {
      if (i !== null && openProject !== null) window.history.replaceState(null, "", target);
      else window.history.pushState(null, "", target);
    }
    setOpenProject(i);
  };

  useEffect(() => {
    const onPop = () => setOpenProject(projectIndexFromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = "Ved Patel";
  }, []);

  const blocks: BioBlock[] = bioLength === "default" ? bio.short : bio.long;

  // Every image/clip currently shown in the bio, in reading order.
  const media = mediaFromBlocks(blocks);

  return (
    <main className="site-shell">
      <article className="content-frame">
        <div className="home-layout">
          <div className="home-copy">
            <h1 className="site-title">
              <a
                className="site-title-link"
                href={site.titleHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={site.titleHrefLabel}
              >
                <span className="site-title-at">@</span>
                {site.handle.replace(/^@/, "")}
              </a>
            </h1>

            <section className="bio-section" aria-label="Biography">
              <div className="bio-toggle">
                <span>Bio</span>
                <div
                  className="bio-toggle-options"
                  role="group"
                  aria-label="Bio length"
                >
                  <button
                    type="button"
                    aria-controls="bio-content"
                    aria-pressed={bioLength === "default"}
                    onClick={() => setBioLength("default")}
                  >
                    Default
                  </button>
                  <button
                    type="button"
                    aria-controls="bio-content"
                    aria-pressed={bioLength === "long"}
                    onClick={() => setBioLength("long")}
                  >
                    Long
                  </button>
                </div>
              </div>
              <div id="bio-content" className="bio-content">
                {blocks.map((block, i) => {
                  if (typeof block === "string") {
                    return (
                      <p className="content-paragraph" key={i}>
                        {renderParagraph(block)}
                      </p>
                    );
                  }
                  if (block.type === "video") {
                    return (
                      <BioVideo
                        key={i}
                        embedUrl={block.embedUrl}
                        title={block.title}
                        spoiler={block.spoiler}
                      />
                    );
                  }
                  if (block.type === "image-row") {
                    const columns = block.images
                      .map((image) =>
                        typeof image.size === "number"
                          ? `${image.size}fr`
                          : (image.size ?? "1fr"),
                      )
                      .join(" ");
                    const rowWidth =
                      block.size === undefined
                        ? undefined
                        : `min(100%, ${typeof block.size === "number" ? `${block.size}rem` : block.size})`;
                    return (
                      <div
                        className="bio-image-row"
                        style={{
                          gridTemplateColumns: columns,
                          width: rowWidth,
                        }}
                        key={i}
                      >
                        {block.images.map((image, j) => (
                          <BioFigure
                            image={image}
                            onOpen={() =>
                              setLightboxIndex(media.indexOf(image))
                            }
                            key={j}
                          />
                        ))}
                      </div>
                    );
                  }
                  const width =
                    block.size === undefined
                      ? undefined
                      : `min(100%, ${typeof block.size === "number" ? `${block.size}rem` : block.size})`;
                  return (
                    <div style={{ width }} key={i}>
                      <BioFigure
                        image={block}
                        onOpen={() => setLightboxIndex(media.indexOf(block))}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="writing-index">
              <section id="projects" aria-labelledby="projects-heading">
                <ProjectsScroll>
                  {projects.map((p, pi) => {
                    const body = (
                      <>
                        {p.image && (
                          <span
                            className={`project-media${p.image.fit === "contain" ? " is-logo" : ""}`}
                          >
                            <img
                              src={p.image.src}
                              alt={p.image.alt}
                              loading="lazy"
                            />
                          </span>
                        )}
                        {!p.image && p.wordmark && (
                          <span
                            className="project-media is-wordmark"
                            aria-hidden="true"
                          >
                            <span>
                              {p.wordmark.slice(0, -1)}
                              <i>{p.wordmark.slice(-1)}</i>
                            </span>
                          </span>
                        )}
                        <span className="project-head">
                          <span className="project-name">{p.name}</span>
                          <span className="blog-tag">{p.tag}</span>
                        </span>
                        <span className="project-blurb">{p.blurb}</span>
                      </>
                    );
                    return (
                      <button
                        type="button"
                        className="project"
                        key={p.name}
                        onClick={() => showProject(pi)}
                        aria-haspopup="dialog"
                      >
                        {body}
                      </button>
                    );
                  })}
                </ProjectsScroll>
              </section>

              <section id="hackathons" aria-labelledby="hackathons-heading">
                <h2 id="hackathons-heading">Hackathons</h2>
                {[...new Set(hackathons.map((h) => h.year))].map((year) => (
                  <div className="year-group" key={year}>
                    <h3 className="year">{year}</h3>
                    <ul className="year-list">
                      {hackathons
                        .filter((h) => h.year === year)
                        .map((h) => (
                          <li key={h.name + (h.result ?? "")}>
                            <span>
                              {h.name}
                              {h.result && (
                                <span className="hack-result">{h.result}</span>
                              )}
                            </span>
                            {h.when && (
                              <span className="blog-tag">{h.when}</span>
                            )}
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* <section id="achievements" aria-labelledby="achievements-heading">
                <h2 id="achievements-heading">Achievements</h2>
                <dl className="facts">
                  {achievements.map((a) => (
                    <div className="fact" key={a.label}>
                      <dt>{a.label}</dt>
                      <dd>{a.text}</dd>
                    </div>
                  ))}
                </dl>
              </section> */}
            </div>
          </div>
        </div>
      </article>
      <ProjectDialog
        items={projects}
        index={openProject}
        onClose={() => showProject(null)}
        onIndexChange={showProject}
      />
      <MediaLightbox
        items={media}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </main>
  );
}
