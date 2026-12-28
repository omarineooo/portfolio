import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import site from '../../data/site'
import { useLang } from '../../lib/lang'
import { ScrollTrigger } from '../../lib/scroll'
import portrait from '../../assets/about/portrait.webp'

/**
 * The statement screen. The reference sets one long justified paragraph in
 * uppercase across the full width, a short mono note under it, and then a
 * surveillance-camera panel with its own HUD. Ours keeps the same order and
 * puts the education and the stack in the margin beside the note.
 */
export default function About() {
  const { t } = useLang()
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('[data-w]')
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          duration: 0.5,
          ease: 'none',
          stagger: 0.02,
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 34%', scrub: true },
        },
      )
      gsap.fromTo(
        el.querySelector('[data-cam]'),
        { clipPath: 'inset(14% 10% 14% 10%)', opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el.querySelector('[data-cam]'), start: 'top 85%' },
        },
      )
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  const words = t(site.about.headline).split(/\s+/)

  return (
    <section ref={root} id="about" className="relative w-full bg-[#121813] pb-[70px] pt-[96px] text-white md:pb-[120px] md:pt-[150px]">
      <div className="t-mono px-[14px] text-[10px] uppercase tracking-[0.02em] text-white/45 md:px-[30px] md:text-[12px]">
        {t(site.about.label)}
      </div>

      <h2 className="headline mt-[18px] px-[14px] text-[26px] leading-[1.02] text-white md:mt-[26px] md:px-[30px] md:text-[3.25vw] md:leading-[1.0]">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} data-w="1" className="inline-block">
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </h2>

      <div className="mt-[26px] grid grid-cols-1 gap-[22px] px-[14px] md:mt-[46px] md:grid-cols-[1fr_1fr] md:gap-[60px] md:px-[30px]">
        <p className="t-mono max-w-[52ch] text-[12px] uppercase leading-[18px] tracking-[-0.01em] text-white/75 md:text-[15px] md:leading-[22px]">
          {t(site.about.paragraph)}
        </p>

        <div className="grid grid-cols-2 gap-[18px] md:gap-[30px]">
          <div>
            <div className="t-mono text-[9px] uppercase tracking-[0.04em] text-white/40 md:text-[11px]">
              {site.education.label.en}
            </div>
            <div className="t-mono mt-[6px] text-[11px] uppercase leading-[15px] tracking-[-0.01em] md:text-[13px] md:leading-[18px]">
              {site.education.school.en}
              <br />
              <span className="text-white/55">{site.education.detail.en}</span>
            </div>
          </div>
          <div>
            <div className="t-mono text-[9px] uppercase tracking-[0.04em] text-white/40 md:text-[11px]">
              {site.skills.label.en}
            </div>
            <div className="t-mono mt-[6px] text-[11px] uppercase leading-[15px] tracking-[-0.01em] text-white/85 md:text-[13px] md:leading-[18px]">
              {site.skills.items.slice(0, 8).map((s) => s.en).join(' · ')}
            </div>
          </div>
        </div>
      </div>

      {/* the surveillance panel */}
      <div className="mt-[40px] px-[14px] md:mt-[70px] md:px-[30px]">
        <a
          data-cam
          href={site.meta.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="Omar Mahmoud on LinkedIn"
          className="group relative mx-auto block aspect-[16/9] w-full max-w-[1080px] overflow-hidden bg-[#0a0d0a] outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          {/* the footage: his portrait, framed by the camera */}
          <img
            src={portrait}
            alt={site.about.film.cam.en ? 'Omar Mahmoud' : 'Omar Mahmoud'}
            draggable="false"
            loading="lazy"
            decoding="async"
            width="2160"
            height="1215"
            className="absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[700ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:brightness-[1.1]"
          />
          {/* the camera's own grade: cool, dim, and darker at the edges so the HUD reads */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_45%,transparent_38%,rgba(6,9,6,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,9,6,0.45)_0%,rgba(6,9,6,0.05)_22%,rgba(6,9,6,0.05)_74%,rgba(6,9,6,0.6)_100%)]" />
          <div className="grain grain-light absolute inset-0 opacity-30" />
          {/* the scan */}
          <div className="scanlines absolute inset-0 opacity-[0.14]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.10)_48%,transparent_52%)] opacity-40" />

          {/* HUD */}
          <div className="t-mono absolute left-[14px] top-[12px] flex items-center gap-[8px] text-[9px] uppercase tracking-[0.03em] text-white/80 md:left-[22px] md:top-[18px] md:text-[11px]">
            <span className="inline-block h-[9px] w-[9px] border-l border-t border-white/70" />
            {t(site.about.film.cam)}
          </div>
          <div className="t-mono absolute right-[14px] top-[12px] flex items-center gap-[7px] text-[9px] uppercase tracking-[0.03em] text-white/80 md:right-[22px] md:top-[18px] md:text-[11px]">
            <span className="inline-block h-[5px] w-[5px] rounded-full bg-white/85" />
            {t(site.about.film.rec)} 00:00:15
            <span className="inline-block h-[9px] w-[9px] border-r border-t border-white/70" />
          </div>
          <div className="t-mono absolute bottom-[12px] left-[14px] text-[9px] uppercase tracking-[0.03em] text-white/60 md:bottom-[18px] md:left-[22px] md:text-[11px]">
            {t(site.about.film.batch)}
          </div>
          <div className="t-mono absolute bottom-[12px] right-[14px] text-[9px] uppercase tracking-[0.03em] text-white/60 md:bottom-[18px] md:right-[22px] md:text-[11px]">
            {t(site.about.film.cooking)}
          </div>

          {/* the frame: a hairline at rest, the same strong edge the gallery images take under the pointer */}
          <span className="pointer-events-none absolute inset-0 border border-white/20" />
          <span className="pointer-events-none absolute inset-0 border-2 border-white/0 transition-colors duration-300 ease-out group-hover:border-white" />
          <span className="pointer-events-none absolute inset-[2px] border border-[#0a0d0a]/0 transition-colors delay-[60ms] duration-300 ease-out group-hover:border-[#0a0d0a]/70" />
        </a>
      </div>
    </section>
  )
}
