import { useEffect, useRef } from 'react'
import site from '../data/site'

/**
 * The seasonal layer: snow, and the three things that make it belong here.
 *
 *  1. It arrives. A short flurry of faster, brighter flakes comes down over the
 *     first seconds and thins out into the steady drift, so the season starts
 *     as a moment rather than as a filter switching on.
 *  2. It answers the pointer. Flakes near the cursor are pushed aside and
 *     swirl back, the same way the hero leans away from the pointer.
 *  3. It gathers. A soft, uneven line of snow builds along the foot of the
 *     window over the first minute or so and stays there, a hairline rule made
 *     of the same stuff as the ones the pages are drawn with.
 *
 * All of it is one canvas, no images, no library, and it blends in difference
 * mode so every flake is white where the page under it is dark and dark where
 * the page is light: it reads against the black sections, the cream panels and
 * the paper contact page without a colour of its own.
 *
 * The window it lives in is a date range in site.seasonal.snow. Outside it the
 * component renders nothing at all and the loop never starts, so the overlay
 * takes itself off on its own and leaves nothing behind.
 */

// local-time YYYY-MM-DD, so the season turns over at the visitor's midnight
const ymd = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function inSeason(season) {
  if (!season || !season.from || !season.until) return false
  const today = ymd(new Date())
  return today >= season.from && today < season.until
}

// an uneven depth along the foot of the window: no noise library, just a few
// sines at unrelated periods, so the snow line never repeats visibly
const drift = (x, w) => {
  const t = (x / w) * Math.PI * 2
  return (
    0.55 +
    0.24 * Math.sin(t * 3.1 + 0.7) +
    0.13 * Math.sin(t * 7.3 + 2.1) +
    0.08 * Math.sin(t * 13.7 + 4.4)
  )
}

export default function Snow() {
  const season = site.seasonal?.snow
  const active = inSeason(season)
  const canvas = useRef(null)

  useEffect(() => {
    if (!active) return undefined
    const el = canvas.current
    if (!el) return undefined
    const ctx = el.getContext('2d')
    if (!ctx) return undefined

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let flakes = []
    let gust = []
    let raf = 0
    let last = 0
    let born = 0
    let px = -9999
    let py = -9999

    const spawn = (anywhere, fast) => {
      const depth = Math.random()
      const boost = fast ? 2.1 : 1
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -8,
        r: 0.7 + depth * 1.6,
        vy: (9 + depth * 25) * boost,
        sway: 7 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        alpha: (0.15 + depth * 0.5) * (fast ? 1.25 : 1),
        vx: 0,
        kick: 0,
      }
    }

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = window.innerWidth
      h = window.innerHeight
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      el.style.width = `${w}px`
      el.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(180, Math.max(50, (w * h) / 11000)))
      flakes = Array.from({ length: count }, () => spawn(true, false))
      // the flurry: extra flakes that start above the window, fall fast, and
      // are gone for good once they leave it, so the page settles by itself
      gust = still
        ? []
        : Array.from({ length: Math.round(count * 0.55) }, () => spawn(false, true))
    }

    const bank = (grown) => {
      // the snow that has gathered along the foot of the window
      const max = 9 * grown
      if (max < 0.4) return
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w; x += 6) {
        const edge = Math.min(1, x / 90, (w - x) / 90)
        const y = h - max * drift(x, w) * Math.max(0, edge)
        if (x === 0) ctx.lineTo(0, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineTo(w, h)
      ctx.closePath()
      ctx.globalAlpha = 0.5 * grown
      ctx.fill()
      ctx.globalAlpha = 1
    }

    const paint = (t) => {
      if (!born) born = t
      const age = (t - born) / 1000
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0
      last = t
      const wind = Math.sin(t * 0.00013) * 14 + Math.sin(t * 0.00041) * 5

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffffff'

      const step = (f) => {
        if (!still) {
          // the pointer pushes flakes out of the way, and they curl back
          const dx = f.x - px
          const dy = f.y - py
          const d2 = dx * dx + dy * dy
          if (d2 < 20000) {
            const d = Math.sqrt(d2) || 1
            const push = (1 - d / 141) * 130
            f.vx += (dx / d) * push * dt
            f.kick += (dy / d) * push * dt
          }
          f.vx *= 0.9
          f.kick *= 0.9
          f.y += (f.vy + f.kick) * dt
          f.x += (wind * (f.r / 1.6) + f.vx) * dt
          f.phase += dt * 0.7
          if (f.x < -20) f.x = w + 20
          if (f.x > w + 20) f.x = -20
        }
        ctx.globalAlpha = f.alpha
        ctx.beginPath()
        ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < flakes.length; i += 1) {
        step(flakes[i])
        if (flakes[i].y > h + 8) flakes[i] = spawn(false, false)
      }
      for (let i = gust.length - 1; i >= 0; i -= 1) {
        step(gust[i])
        if (gust[i].y > h + 8) gust.splice(i, 1)
      }
      ctx.globalAlpha = 1

      bank(Math.min(1, age / 70))

      if (!still) raf = requestAnimationFrame(paint)
    }

    const start = () => {
      if (still || raf) return
      last = 0
      raf = requestAnimationFrame(paint)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }
    const onPointer = (e) => {
      px = e.clientX
      py = e.clientY
    }
    const onLeave = () => {
      px = -9999
      py = -9999
    }
    const onResize = () => {
      build()
      if (still) paint(performance.now())
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    build()
    if (still) paint(performance.now())
    else start()

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="snow-layer pointer-events-none fixed inset-0 z-[60] block"
    />
  )
}
