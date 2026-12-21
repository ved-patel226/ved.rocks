import { useState } from "react"

type BioVideoProps = {
  embedUrl: string
  title: string
  spoiler: string
}

export default function BioVideo({ embedUrl, title, spoiler }: BioVideoProps) {
  const [open, setOpen] = useState(false)

  return (
    <details className="bio-video" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{spoiler}</summary>
      {open && (
        <div className="bio-video-frame">
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
    </details>
  )
}
