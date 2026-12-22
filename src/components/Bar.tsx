import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { label: "About", href: "/", match: (p: string) => p === "/" || p.startsWith("/projects/") },
  { label: "Travel", href: "/travel", match: (p: string) => p === "/travel" },
  { label: "CV", href: "/ved-patel-resume.pdf", match: () => false, external: true },
  { label: "Contact", href: "mailto:talk2ved11@gmail.com", match: () => false },
]

export default function Bar({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  return (
    <nav
      className="site-nav"
      aria-label="Main"
      ref={ref}
      data-open={open}
      data-wide={path === "/travel"}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        className="site-nav-toggle"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-nav-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <ul className="site-nav-menu" id="site-nav-menu">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              aria-current={link.match(path) ? "page" : undefined}
              {...("external" in link && link.external
                ? { target: "_blank", rel: "noopener" }
                : {})}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
