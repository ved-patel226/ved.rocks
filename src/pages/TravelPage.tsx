import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ChevronLeft, ChevronRight, Trophy, X } from "lucide-react";
import "../travel.css";
import { travel, type TravelPhoto } from "../content";

const photos = travel.filter((p): p is TravelPhoto => p !== null);

// Spacer entries in `travel` are ignored; the grid reflows photos into 2–4 columns.
const cells = photos.map((photo, index) => ({ photo, index }));

export default function TravelPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Hover preview: `shown` is the photo being previewed; `previewOn` is whether
  // the pointer is over a photo right now.
  const [shown, setShown] = useState<{
    photo: TravelPhoto;
    side: "left" | "right";
  } | null>(null);
  const [previewOn, setPreviewOn] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const previous = document.title;
    document.title = "Travel — Ved Patel";
    return () => {
      document.title = previous;
    };
  }, []);

  const reduceMotion = useReducedMotion();

  // Open / close the native modal dialog and lock page scroll while it's open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const root = document.documentElement;
    if (openIndex !== null) {
      if (!dialog.open) dialog.showModal();
      root.style.overflow = "hidden";
      return () => {
        root.style.overflow = "";
      };
    }
    if (dialog.open) dialog.close();
  }, [openIndex]);

  // Quietly warm the next and previous photos while one is open.
  useEffect(() => {
    if (openIndex === null || photos.length < 2) return;
    const neighbours = [
      photos[(openIndex + 1) % photos.length],
      photos[(openIndex - 1 + photos.length) % photos.length],
    ];
    for (const p of neighbours) {
      const img = new Image();
      img.src = p.srcLarge;
    }
  }, [openIndex]);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback((delta: number) => {
    setOpenIndex((i) =>
      i === null ? i : (i + delta + photos.length) % photos.length,
    );
  }, []);

  const active = openIndex !== null ? photos[openIndex] : null;

  return (
    <>
      <main className="site-shell travel-shell">
        <div className="travel-frame">
          <nav className="travel-top" aria-label="Page">
            <a href="/">
              <ArrowLeft aria-hidden="true" />
              Home
            </a>
            {/* <span>{photos.length} postcards</span> */}
          </nav>
          <header className="travel-header">
            <p className="travel-eyebrow">Travel</p>
            <h1 className="travel-title">Where work has taken me</h1>
            <p className="travel-lede">
              Photos from hackathons since 2025. Tap any photo to see it up
              close.
            </p>
          </header>
        </div>

        <div className="travel-grid">
          {cells.map((cell) => (
              <div
                className="travel-cell"
                key={cell.photo.src}
              >
                <button
                  type="button"
                  className="travel-media"
                  onClick={() => {
                    setPreviewOn(false);
                    setOpenIndex(cell.index);
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    const box = e.currentTarget.getBoundingClientRect();
                    const side =
                      box.left + box.width / 2 < window.innerWidth / 2
                        ? "left"
                        : "right";
                    setShown({ photo: cell.photo, side });
                    setPreviewOn(true);
                  }}
                  onPointerLeave={() => setPreviewOn(false)}
                  aria-label={`${cell.photo.title}, ${cell.photo.place} — open photo`}
                >
                  <motion.span
                    className="travel-reveal"
                    initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 0.8, 0.2, 1],
                      delay: (cell.index % 4) * 0.09,
                    }}
                  >
                    <img
                      src={cell.photo.src}
                      srcSet={cell.photo.srcSet}
                      sizes="(max-width: 639px) 45vw, (max-width: 999px) 30vw, 24vw"
                      width={cell.photo.width}
                      height={cell.photo.height}
                      style={
                        {
                          "--ar": cell.photo.width / cell.photo.height,
                        } as CSSProperties
                      }
                      alt=""
                      loading={cell.index < 4 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </motion.span>
                </button>
              </div>
          ))}
        </div>

        <p className="travel-soon">More coming soon!</p>
      </main>

      <AnimatePresence>
        {previewOn && openIndex === null && shown && (
          <motion.aside
            key="preview"
            className="travel-preview"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <AnimatePresence>
              <motion.div
                key={shown.photo.src}
                className="travel-preview-stage"
                data-side={shown.side}
                initial="hidden"
                animate="shown"
                exit="hidden"
                variants={{
                  hidden: { transition: { duration: 0.25 } },
                  shown: { transition: { staggerChildren: 0.12 } },
                }}
              >
                <motion.img
                  className="travel-preview-img"
                  src={shown.photo.srcLarge}
                  width={shown.photo.width}
                  height={shown.photo.height}
                  alt=""
                  variants={{
                    hidden: reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, filter: "blur(6px)" },
                    shown: {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                      transition: { duration: 0.9, ease: [0.16, 0.8, 0.2, 1] },
                    },
                  }}
                />
                <motion.div
                  className="travel-preview-info"
                  variants={{
                    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: [0.16, 0.8, 0.2, 1] },
                    },
                  }}
                >
                  <h2 className="travel-preview-title">{shown.photo.event.name}</h2>
                  <p className="travel-preview-caption">{shown.photo.title}</p>
                  <p className="travel-preview-place">{shown.photo.place}</p>
                  {shown.photo.date && (
                    <p className="travel-preview-date">{shown.photo.date}</p>
                  )}
                  {shown.photo.event.award && (
                    <p className="award">
                      <Trophy aria-hidden="true" />
                      {shown.photo.event.award}
                    </p>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.aside>
        )}
      </AnimatePresence>

      {createPortal(
        <dialog
          ref={dialogRef}
          className="lightbox"
          aria-label="Photo viewer"
          onClose={close}
          onClick={(e) => {
            // The figure fills the dialog, so a click on the empty space around
            // the photo lands on the dialog or the figure itself.
            const target = e.target as HTMLElement;
            if (
              e.target === e.currentTarget ||
              target.classList.contains("lightbox-figure")
            )
              close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              step(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              step(-1);
            }
          }}
        >
          {active && openIndex !== null && (
            <figure className="lightbox-figure">
              <img
                key={active.srcLarge}
                className="lightbox-img"
                src={active.srcLarge}
                width={active.width}
                height={active.height}
                alt={active.alt}
                decoding="async"
              />
              <figcaption className="lightbox-caption">
                <span aria-hidden="true" />
                <span className="lightbox-text">
                  <span className="lightbox-title">{active.event.name}</span>
                  <span className="lightbox-quip">{active.title}</span>
                  <span className="lightbox-meta">{active.place}</span>
                  {active.date && (
                    <span className="lightbox-date">{active.date}</span>
                  )}
                  {active.event.award && (
                    <span className="award award-dark">
                      <Trophy aria-hidden="true" />
                      {active.event.award}
                    </span>
                  )}
                </span>
                <span className="lightbox-count">
                  {openIndex + 1} / {photos.length}
                </span>
              </figcaption>
              <button
                type="button"
                className="lightbox-btn lightbox-close"
                onClick={close}
                aria-label="Close photo viewer"
              >
                <X aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lightbox-btn lightbox-prev"
                onClick={() => step(-1)}
                aria-label="Previous photo"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lightbox-btn lightbox-next"
                onClick={() => step(1)}
                aria-label="Next photo"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </figure>
          )}
        </dialog>,
        document.body,
      )}
    </>
  );
}
