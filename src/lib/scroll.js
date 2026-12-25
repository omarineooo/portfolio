import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// one shared, mutable store the WebGL scene reads every frame
export const scrollState = {
  y: 0,
  velocity: 0,
  progress: 0,
  vh: typeof window !== 'undefined' ? window.innerHeight : 900,
  pointer: { x: 0, y: 0 },
  pointerTarget: { x: 0, y: 0 },
}

let lenis = null

export function initSmoothScroll() {
  if (lenis) return lenis
  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    smoothWheel: true,
    syncTouch: false,
  })

  lenis.on('scroll', ({ scroll, velocity }) => {
    scrollState.y = scroll
    scrollState.velocity = velocity
    ScrollTrigger.update()
  })

  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  window.addEventListener(
    'pointermove',
    (e) => {
      scrollState.pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.pointerTarget.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )

  const resize = () => {
    scrollState.vh = window.innerHeight
    ScrollTrigger.refresh()
  }
  window.addEventListener('resize', resize)
  window.addEventListener('langchange', () => setTimeout(() => ScrollTrigger.refresh(), 120))

  // pinned sections are measured before fonts, images and the 3D canvas settle,
  // so refresh once each of those lands instead of trusting the first pass
  const refreshAll = () => ScrollTrigger.refresh()
  window.addEventListener('load', refreshAll)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(refreshAll, 60))
  ;[140, 600, 1400, 2600].forEach((ms) => setTimeout(refreshAll, ms))

  return lenis
}

export function getLenis() {
  return lenis
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate })
  else window.scrollTo(0, 0)
}

export function stopScroll() {
  lenis?.stop()
}
export function startScroll() {
  lenis?.start()
}

if (typeof window !== 'undefined') {
  window.ScrollTrigger = ScrollTrigger
  window.gsap = gsap
}

export { gsap, ScrollTrigger }
