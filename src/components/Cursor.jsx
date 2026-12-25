import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    document.documentElement.style.cursor = 'none'
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let raf

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      const el = e.target.closest?.('[data-cursor], a, button')
      if (el && el.getAttribute('data-cursor') === 'none') {
        // a plain target: the cursor stays a dot, nothing grows over it
        setActive(false)
        setLabel('')
      } else if (el) {
        setActive(true)
        setLabel(el.getAttribute('data-cursor') || '')
      } else {
        setActive(false)
        setLabel('')
      }
    }

    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.style.cursor = ''
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <div
        ref={dot}
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-paper mix-blend-difference"
      />
      <div
        ref={ring}
        className={`absolute left-0 top-0 flex items-center justify-center rounded-full mix-blend-difference transition-[width,height,background-color] duration-300 ${
          active ? 'h-[76px] w-[76px] bg-paper' : 'h-[30px] w-[30px] border border-paper/70'
        }`}
      >
        <span
          className={`t-mono text-center text-[8px] uppercase leading-[1.15] text-ink transition-opacity duration-200 ${
            active && label ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  )
}
