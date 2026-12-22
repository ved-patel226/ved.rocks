import katex from "katex"
import "katex/dist/katex.min.css"
import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, CaretLeft, CaretRight, GithubLogo, X } from "@phosphor-icons/react"
import type { Project } from "../content"

type Props = {
  items: Project[]
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
}

// Renders `code` spans and LaTeX math in details text: $inline$ and $$display$$.
// A `$` only opens math when no space follows it, and closes it when no space
// precedes it and no digit follows, so prices like "$300" stay plain text.
const MATH = /(\$\$[^$]+\$\$|\$[^\s$](?:[^$]*[^\s$])?\$(?!\d)|`[^`]+`)/g

function tex(src: string, display: boolean, key: number) {
  const html = katex.renderToString(src, { displayMode: display, throwOnError: false, output: "html" })
  return <span key={key} className={display ? "pv-math is-display" : "pv-math"} dangerouslySetInnerHTML={{ __html: html }} />
}

function inline(text: string) {
  return text.split(MATH).map((part, i) => {
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith("$$")) return tex(part.slice(2, -2).trim(), true, i)
    if (part.startsWith("$") && part.length > 2) return tex(part.slice(1, -1), false, i)
    return part
  })
}

export default function ProjectDialog({ items, index, onClose, onIndexChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const root = document.documentElement
    if (index !== null) {
      if (!dialog.open) dialog.showModal()
      root.style.overflow = "hidden"
      return () => {
        root.style.overflow = ""
      }
    }
    if (dialog.open) dialog.close()
  }, [index])

  useEffect(() => {
    ref.current?.querySelector(".pv-scroll")?.scrollTo(0, 0)
  }, [index])

  const project = index !== null ? items[index] : null

  function step(delta: number) {
    if (index === null) return
    onIndexChange((index + delta + items.length) % items.length)
  }

  const pictures = project
    ? [...(project.image ? [project.image] : []), ...(project.gallery ?? [])]
    : []

  return createPortal(
    <dialog
      ref={ref}
      className="pv"
      aria-label={project?.name ?? "Project"}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault()
          step(1)
        } else if (e.key === "ArrowLeft") {
          e.preventDefault()
          step(-1)
        }
      }}
    >
      {project && index !== null && (
        <div className="pv-scroll" key={project.name}>
          <article className="pv-article">
            <div className="pv-pics">
              {pictures.map((pic, i) => (
                <img
                  key={i}
                  className={`pv-pic${"fit" in pic && pic.fit === "contain" ? " is-logo" : ""}`}
                  src={pic.src}
                  alt={pic.alt}
                  decoding="async"
                />
              ))}
              {pictures.length === 0 && project.wordmark && (
                <div className="pv-pic is-wordmark" aria-hidden="true">
                  <span>
                    {project.wordmark.slice(0, -1)}
                    <i>{project.wordmark.slice(-1)}</i>
                  </span>
                </div>
              )}
            </div>

            <h3 className="pv-title">{project.name}</h3>

            <div className="pv-text">
              <div className="pv-copy">
                {(project.details ?? [project.blurb]).map((para, i) => (
                  <p key={i}>{inline(para)}</p>
                ))}
                {project.facts && (
                  <ul className="pv-facts">
                    {project.facts.map((f) => (
                      <li key={f.label}>
                        <span>{f.label}</span> {f.value}
                      </li>
                    ))}
                  </ul>
                )}
                {project.href && (
                  <a href={project.href} target="_blank" rel="noopener">
                    {project.linkLabel ?? "View on GitHub"}
                  </a>
                )}
                {project.githubHref && (
                  <a href={project.githubHref} target="_blank" rel="noopener">
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      )}

      <div className="pv-icons">
        <button type="button" className="pv-icon" onClick={() => step(-1)} aria-label="Previous project" title="Previous">
          <CaretLeft aria-hidden="true" weight="light" />
        </button>
        <button type="button" className="pv-icon" onClick={() => step(1)} aria-label="Next project" title="Next">
          <CaretRight aria-hidden="true" weight="light" />
        </button>
        {project?.href && (
          <a
            className="pv-icon"
            href={project.href}
            target="_blank"
            rel="noopener"
            aria-label={project.linkLabel ?? "View on GitHub"}
            title={project.linkLabel ?? "View on GitHub"}
          >
            {project.href.includes("github.com") ? (
              <GithubLogo aria-hidden="true" weight="light" />
            ) : (
              <ArrowUpRight aria-hidden="true" weight="light" />
            )}
          </a>
        )}
        {project?.githubHref && (
          <a
            className="pv-icon"
            href={project.githubHref}
            target="_blank"
            rel="noopener"
            aria-label="View on GitHub"
            title="View on GitHub"
          >
            <GithubLogo aria-hidden="true" weight="light" />
          </a>
        )}
        <button type="button" className="pv-icon" onClick={onClose} aria-label="Close" title="Close">
          <X aria-hidden="true" weight="light" />
        </button>
      </div>

    </dialog>,
    document.body,
  )
}
