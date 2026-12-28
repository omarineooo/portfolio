import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { startScroll, stopScroll } from '../lib/scroll'

const pad = (n) => String(n).padStart(2, '0')

/**
 * The certificate viewer. One image, large, on the page's own dark; the count
 * and the close at the top, the title and issuer at the foot, arrows to step
 * through the set. Escape and a click outside close it, the arrow keys move.
 * The page behind it stops scrolling while it is open.
 */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const root = useRef(null)
  const img = useRef(null)
  const item = items[index]

  // the handlers below are registered once, so they read the live values from
  // refs instead of being torn down and rebuilt on every step
  const live = useRef({ index, onClose, onIndex })
  live.current = { index, onClose, onIndex }

  useEffect(() => {
    const step = (d) => {
      const { index: i, onIndex: set } = live.current
      const n = items.length
      if (n < 2) return
      set((i + d + n) % n)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        live.current.onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        step(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        step(-1)
      }
    }

    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    stopScroll()
    window.addEventListener('keydown', onKey)
    if (root.current) root.current.focus({ preventScroll: true })
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: 'power2.out' })

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      startScroll()
      if (previous && previous.focus) previous.focus({ preventScroll: true })
    }
  }, [items.length])

  // each step fades the new image in rather than snapping
  useEffect(() => {
    if (!img.current) return undefined
    const tween = gsap.fromTo(
      img.current,
      { opacity: 0, scale: 0.994 },
      { opacity: 1, scale: 1, duration: 0.34, ease: 'power2.out' },
    )
    return () => tween.kill()
  }, [index])

  if (!item) return null

  const many = items.length > 1
  const meta = [item.issuer, item.date].filter(Boolean).join(' — ')

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      tabIndex={-1}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex flex-col bg-[#0a0d0a] outline-none"
    >
      <div className="flex items-start justify-between px-[14px] pt-[16px] text-white md:px-[30px] md:pt-[19px]">
        <span className="t-mono text-[12px] uppercase tabular-nums tracking-[-0.01em] text-white/60 md:text-[14px]">
          ({pad(index + 1)}/{pad(items.length)})
        </span>
        <button
          type="button"
          onClick={onClose}
          className="t-mono text-[12px] uppercase tracking-[-0.01em] hover:opacity-60 md:text-[14px]"
        >
          Close ✕
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-[14px] py-[14px] md:px-[70px] md:py-[20px]">
        <img
          ref={img}
          src={item.image}
          alt={item.title}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="flex items-end justify-between gap-[16px] px-[14px] pb-[18px] text-white md:px-[30px] md:pb-[22px]">
        <div className="min-w-0">
          <div className="t-mono text-[12px] uppercase leading-[17px] tracking-[-0.01em] md:text-[14px]">
            {item.title}
          </div>
          <div className="t-mono mt-[3px] text-[11px] uppercase leading-[16px] tracking-[-0.01em] text-white/55 md:text-[12px]">
            {meta}
            {item.detail ? ` — ${item.detail}` : ''}
            {item.note ? ` — ${item.note}` : ''}
          </div>
        </div>

        {many ? (
          <div className="t-mono flex shrink-0 items-center gap-[14px] text-[11px] uppercase tracking-[-0.01em] md:text-[13px]">
            <button type="button" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length) }} className="hover:opacity-60">
              ← Prev
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length) }} className="hover:opacity-60">
              Next →
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
