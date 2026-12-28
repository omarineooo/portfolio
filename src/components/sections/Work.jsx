import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import site from '../../data/site'
import { useLang } from '../../lib/lang'
import { useGo } from '../PageMask'
import { images } from '../../pages/workImages'
import { ScrollTrigger } from '../../lib/scroll'

/**
 * Featured work. The section pins and the vertical scroll turns sideways: the
 * row of cards travels left until the last project is in view, and only then
 * does the page carry on down. Each card is its project's main capture, blurred
 * back to a soft field, with the name and meta in black over it.
 */
export default function Work() {
  const { t } = useLang()
  const go = useGo()
  const items = site.work.items
  const root = useRef(null)
  const track = useRef(null)
  const fill = useRef(null)
  const ticks = useRef(null)

  // layout effect for the same reason as the work index: the pin wraps the
  // section in a spacer, and it must be unwrapped before React removes it
  useLayoutEffect(() => {
    const el = root.current
    const row = track.current
    if (!el || !row) return undefined

    const ctx = gsap.context(() => {
      const travel = () => Math.max(0, row.scrollWidth - window.innerWidth)

      const paint = (p) => {
        if (fill.current) fill.current.style.width = `${Math.max(4, p * 100)}%`
        const kids = ticks.current ? ticks.current.children : []
        for (let i = 0; i < kids.length; i += 1) {
          kids[i].style.background =
            (i + 1) / kids.length <= p ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)'
        }
      }

      const tween = gsap.to(row, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${travel()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => paint(self.progress),
          onRefresh: (self) => paint(self.progress),
        },
      })

      gsap.fromTo(
        el.querySelectorAll('[data-card]'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 82%' },
        },
      )

      paint(tween.scrollTrigger ? tween.scrollTrigger.progress : 0)
    }, el)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={root}
      id="work"
      className="relative w-full overflow-hidden bg-[#121813] pb-[54px] pt-[78px] text-white md:pb-[70px] md:pt-[104px]"
    >
      <div className="flex items-baseline justify-between px-[14px] md:px-[30px]">
        <span className="t-mono text-[11px] uppercase tracking-[0.01em] text-white/55 md:text-[14px]">
          {t(site.work.label)}
        </span>
        <span className="t-mono text-[11px] uppercase tracking-[0.01em] text-white/40 md:text-[14px]">
          ({String(items.length).padStart(2, '0')})
        </span>
      </div>

      <div className="mt-[18px] overflow-hidden md:mt-[26px]">
        <div
          ref={track}
          className="flex w-max gap-[10px] pl-[14px] will-change-transform md:gap-[14px] md:pl-[30px]"
        >
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              data-card
              onClick={() => go(`/work/${p.slug}`)}
              className="group relative shrink-0 overflow-hidden bg-[#e6e2d8] text-left"
              style={{ width: 'clamp(280px, 29.6vw, 460px)', aspectRatio: '3 / 4' }}
            >
              <img
                src={images[p.image]}
                alt=""
                aria-hidden="true"
                draggable="false"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.18] object-cover blur-[6px] brightness-[1.2] saturate-[1.0] transition-transform duration-[1000ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.45]"
              />
              <span className="absolute inset-0 bg-[#f0ede4]/22" />
              {/* pale at the top and foot so the black type holds over any capture */}
              <span className="absolute inset-x-0 top-0 h-[38%] bg-[linear-gradient(180deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />
              <span className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />

              <span className="t-mono pointer-events-none absolute inset-x-0 top-[14px] text-center text-[13px] uppercase tracking-[-0.01em] text-[#121813] md:top-[18px] md:text-[16px]">
                {p.name}
              </span>

              <span className="t-mono pointer-events-none absolute inset-x-0 bottom-[14px] text-center text-[11px] uppercase leading-[16px] tracking-[-0.01em] text-[#121813] md:bottom-[18px] md:text-[14px] md:leading-[20px]">
                {p.date}
                <br />
                {p.disciplines}
              </span>

              <span className="t-mono pointer-events-none absolute bottom-[14px] left-[14px] text-[10px] tabular-nums text-[#121813]/55">
                ({String(i + 1).padStart(2, '0')})
              </span>
            </button>
          ))}
          <span className="w-[14px] shrink-0 md:w-[30px]" aria-hidden="true" />
        </div>
      </div>

      {/* the ticks */}
      <div className="mt-[16px] flex items-center gap-[10px] px-[14px] md:mt-[22px] md:px-[30px]">
        <span className="relative block h-[9px] w-[34px] border border-white/40">
          <span ref={fill} className="absolute inset-y-0 left-0 block w-[6%] bg-white" />
        </span>
        <span ref={ticks} className="flex flex-1 items-center gap-[3px] overflow-hidden">
          {Array.from({ length: 44 }).map((_, i) => (
            <span key={i} className="block h-[9px] w-px shrink-0 bg-white/25" />
          ))}
        </span>
      </div>
    </section>
  )
}
