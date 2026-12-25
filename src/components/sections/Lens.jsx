import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../../lib/lang'
import { ScrollTrigger } from '../../lib/scroll'
import site from '../../data/site'

export default function Lens() {
  const { t } = useLang()
  const ref = useRef(null)
  const total = site.lens.frames

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray('[data-frame]')
      gsap.fromTo(
        frames,
        { scale: 1.34, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: 0.7 },
        },
      )
      gsap.fromTo(
        '[data-lens-text]',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 55%', end: 'bottom 60%', scrub: 0.7 },
        },
      )
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="mx-auto mt-[70px] w-full max-w-[1000px] md:mt-[120px]">
      <div className="relative aspect-[5/3] w-full overflow-hidden bg-[#101010]">
        {/* vertical bands */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="relative flex-1 border-r border-paper/10 last:border-r-0"
              style={{
                background:
                  i % 2 === 0
                    ? 'linear-gradient(to bottom, rgba(255,255,255,.05), rgba(0,0,0,.35))'
                    : 'linear-gradient(to bottom, rgba(255,255,255,.02), rgba(0,0,0,.55))',
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,rgba(255,255,255,.10),transparent_70%)]" />
        <div className="absolute inset-0 grain grain-light opacity-60" />

        {/* nested frames */}
        {Array.from({ length: total }).map((_, i) => {
          const k = i / total
          return (
            <div
              key={i}
              data-frame
              className="absolute left-1/2 top-1/2 border border-paper/25"
              style={{
                width: `${86 - k * 74}%`,
                height: `${86 - k * 74}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <span className="t-mono absolute left-1 top-1 text-[7px] text-paper/60 md:text-[9px]">
                0{total - i}
              </span>
            </div>
          )
        })}

        <div
          data-lens-text
          className="t-body absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 text-center text-[12px] uppercase leading-[1.35] tracking-[-0.01em] text-paper md:text-[16px] md:leading-[20px]"
        >
          {t(site.lens.center)
            .split('\n')
            .map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
        </div>
      </div>
    </div>
  )
}
