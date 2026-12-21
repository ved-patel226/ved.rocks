import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react"
import "../travel.css"
import type { BioImage } from "../content"

type MediaLightboxProps = {
  items: BioImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
}

export default function MediaLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: MediaLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Open / close the native modal dialog and lock page scroll while it's open.
  useEffect(() => {
    const dialog = dialogRef.current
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

  function step(delta: number) {
    if (index === null || items.length < 2) return
    onIndexChange((index + delta + items.length) % items.length)
  }

  const active = index !== null ? items[index] : null

  return createPortal(
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Media viewer"
      onClose={onClose}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (e.target === e.currentTarget || target.classList.contains("lightbox-figure")) {
          onClose()
        }
      }}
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
      {active && index !== null && (
        <figure className="lightbox-figure">
          {active.kind === "video" ? (
            <video
              key={active.src}
              className="lightbox-video"
              src={active.src}
              aria-label={active.alt}
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          ) : (
            <img
              key={active.src}
              className="lightbox-img"
              src={active.src}
              alt={active.alt}
              decoding="async"
            />
          )}
          <figcaption className="lightbox-caption">
            <span aria-hidden="true" />
            <span className="lightbox-text">
              <span className="lightbox-title">{active.caption ?? active.alt}</span>
            </span>
            <span className="lightbox-count">
              {index + 1} / {items.length}
            </span>
          </figcaption>
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            onClick={onClose}
            aria-label="Close media viewer"
          >
            <X aria-hidden="true" weight="light" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-btn lightbox-prev"
                onClick={() => step(-1)}
                aria-label="Previous media"
              >
                <CaretLeft aria-hidden="true" weight="light" />
              </button>
              <button
                type="button"
                className="lightbox-btn lightbox-next"
                onClick={() => step(1)}
                aria-label="Next media"
              >
                <CaretRight aria-hidden="true" weight="light" />
              </button>
            </>
          )}
        </figure>
      )}
    </dialog>,
    document.body,
  )
}
