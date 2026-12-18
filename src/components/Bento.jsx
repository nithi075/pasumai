import { useEffect, useState } from 'react'

// Bento-style photo grid with a simple lightbox. Tile sizes repeat in a 10-photo pattern (see .bento in styles.css).
export default function Bento({ items }) {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % items.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, items.length])

  if (!items.length) return null
  return (
    <>
      <div className="bento">
        {items.map((it, i) => (
          <button type="button" className="bento__tile" key={it.id} onClick={() => setOpen(i)} aria-label={`Open photo: ${it.alt || i + 1}`}>
            <img src={it.src} alt={it.alt} loading="lazy" />
            {it.alt && <span>{it.alt}</span>}
          </button>
        ))}
      </div>
      {open !== null && items[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button type="button" className="lightbox__x" aria-label="Close">✕</button>
          <img src={items[open].src} alt={items[open].alt} onClick={(e) => e.stopPropagation()} />
          {items[open].alt && <p>{items[open].alt}</p>}
        </div>
      )}
    </>
  )
}
