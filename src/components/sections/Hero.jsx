import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../../lib/lang'
import site from '../../data/site'
import Marquee from '../Marquee'

export default function Hero() {
  const { t, lang } = useLang()
  const ref = useRef(null)
  const intro = useRef(null)
  const hint = useRef(null)

  useEffect(() => {
    const el = intro.current
    if (!el) return
    const words = el.querySelectorAll('[data-w]')
    const tl = gsap.timeline({ delay: 1.5 })
    tl.fromTo(
      words,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.022 },
    )
    return () => tl.kill()
  }, [lang])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const h = window.innerHeight
      const p = Math.min(1, y / h)
      if (intro.current) {
        intro.current.style.opacity = String(Math.max(0, 1 - p * 1.6))
        intro.current.style.transform = `translate3d(0, ${-p * 60}px, 0)`
      }
      if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - p * 2.2))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const words = t(site.hero.intro).split(/\s+/)

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <Marquee />

      <div className="absolute inset-x-0 top-[52%] flex justify-center px-5 md:top-[47.8%] md:px-10">
        <p
          ref={intro}
          className="t-mono max-w-[340px] text-left text-[13px] normal-case leading-[1.45] tracking-[-0.01em] text-ink md:max-w-[700px] md:text-center md:text-[13px] md:uppercase md:leading-[14px]"
        >
          {words.map((w, i) => (
            <span key={`${w}-${i}`} data-w="1" className="inline-block">
              {w}
              {i < words.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </p>
      </div>

      <div
        ref={hint}
        className="t-body absolute inset-x-0 bottom-[16%] text-center text-[11px] uppercase tracking-[0.02em] text-ink md:bottom-[22%] md:text-[15px]"
      >
        {t(site.hero.scroll)}
      </div>
    </section>
  )
}
