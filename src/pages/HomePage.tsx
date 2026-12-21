import { useEffect, useState, type ReactNode } from "react";
import BioVideo from "../components/BioVideo";
import MediaLightbox from "../components/MediaLightbox";
import {
  achievements,
  bio,
  hackathons,
  projects,
  site,
  type BioBlock,
  type BioImage,
} from "../content";

type BioLength = "default" | "long";

// Turns [label](https://...) inside a paragraph into a real link.
const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;

function renderParagraph(text: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a key={start} href={match[2]} target="_blank" rel="noopener noreferrer">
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

export default function HomePage() {
  const [bioLength, setBioLength] = useState<BioLength>("default");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
                <h2 id="projects-heading">Projects</h2>
                <div className="project-grid">
                  {projects.map((p) => {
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
                    return p.href ? (
                      <a className="project" href={p.href} key={p.name}>
                        {body}
                      </a>
                    ) : (
                      <div className="project" key={p.name}>
                        {body}
                      </div>
                    );
                  })}
                </div>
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
      <MediaLightbox
        items={media}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </main>
  );
}
