import { useEffect, useRef } from 'react'
import { focusFor } from '../pages/workImages'

/**
 * A project's views as a sideways row of small images: two or three on screen
 * at once, the row running off both edges of the page. Drag it, wheel it, or
 * swipe it on a phone.
 */
export default function GalleryRow({ items, name, href }) {
  const row = useRef(null)

  useEffect(() => {
    const el = row.current
    if (!el) return undefined

    let down = false
    let startX = 0
    let startLeft = 0
    let moved = false

    // the row only takes the pointer once a drag actually starts, so a plain
    // click still lands on the image and opens the project's live site
    const onDown = (e) => {
      if (e.pointerType === 'touch') return
      down = true
      moved = false
      startX = e.clientX
      startLeft = el.scrollLeft
    }

    const onMove = (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) > 4) {
        moved = true
        el.setPointerCapture?.(e.pointerId)
        el.classList.add('is-dragging')
      }
      if (!moved) return
      el.scrollLeft = startLeft - dx
    }

    const onUp = (e) => {
      if (!down) return
      down = false
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId)
      el.classList.remove('is-dragging')
    }

    const onClick = (e) => {
      if (!moved) return
      e.preventDefault()
      e.stopPropagation()
      moved = false
    }

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const can =
        (e.deltaY > 0 && el.scrollLeft < max - 1) || (e.deltaY < 0 && el.scrollLeft > 1)
      if (!can) return
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('click', onClick, true)
    el.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('wheel', onWheel)
    }
  }, [items])

  if (!items || items.length === 0) return null

  return (
    <div
      ref={row}
      data-cursor="DRAG"
      className="gallery-row flex w-full select-none gap-[10px] overflow-x-auto overflow-y-hidden md:gap-[16px]"
    >
      {items.map((src, i) => (
        <a
          key={i}
          href={href || undefined}
          target={href ? '_blank' : undefined}
          rel={href ? 'noreferrer' : undefined}
          data-cursor="none"
          className="group relative block shrink-0 overflow-hidden bg-white/5"
          style={{ width: 'clamp(200px, 30vw, 300px)', aspectRatio: '2 / 3' }}
        >
          <img
            src={src}
            alt={`${name} — view ${i + 1}`}
            loading="lazy"
            draggable="false"
            style={{ objectPosition: focusFor(src) }}
            className="h-full w-full object-cover transition-[transform,filter] duration-[700ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] group-hover:brightness-[1.12]"
          />
          {/* the frame that arrives under the pointer */}
          <span className="pointer-events-none absolute inset-0 border-2 border-white/0 transition-colors duration-300 ease-out group-hover:border-white" />
          <span className="pointer-events-none absolute inset-[2px] border border-[#0a0d0a]/0 transition-colors delay-[60ms] duration-300 ease-out group-hover:border-[#0a0d0a]/70" />
        </a>
      ))}
      <div className="w-[14px] shrink-0 md:w-[30px]" aria-hidden="true" />
    </div>
  )
}
