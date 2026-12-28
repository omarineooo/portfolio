import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import site from '../data/site'
import { useLang } from '../lib/lang'
import { useGo } from '../components/PageMask'
import { images, galleries, focusFor, isCover } from './workImages'
import { ScrollTrigger } from '../lib/scroll'

/**
 * The work route, built to the reference's measurements: one light panel per
 * project, the project's capture held in the middle of it at the reference's
 * size, the labels in black around it. The page pins and the vertical scroll
 * turns sideways, so each project travels in from the right as the last one
 * leaves to the left, and only after the sixth does the page carry on down.
 */

const CARD_W = 'clamp(140px, 12vw, 196px)'

// the light panels carry the project's own captures, never the wide cover:
// the cover belongs to the project page only
const views = (slug) => {
  const g = (galleries[slug] || []).filter((src) => !isCover(src))
  return g.length ? g : [images[slug]]
}

export default function WorkIndex() {
  const { t } = useLang()
  const go = useGo()
  const items = site.work.items
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const track = useRef(null)

  const pad = (n) => String(n).padStart(2, '0')

  // the pinned sideways travel.
  // A layout effect on purpose: the pin wraps this section in a spacer div, and
  // the cleanup that unwraps it has to run before React takes the section out
  // of the DOM. In a passive effect the removal happened first and React threw
  // "removeChild ... not a child of this node", which blanked the page on every
  // route change out of here.
  useLayoutEffect(() => {
    const el = root.current
    const row = track.current
    if (!el || !row) return undefined

    const ctx = gsap.context(() => {
      const travel = () => Math.max(0, row.scrollWidth - window.innerWidth)
      gsap.to(row, {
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
          onUpdate: (self) => setActive(Math.round(self.progress * (items.length - 1))),
        },
      })
    }, el)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [items.length])

  // on a phone the page scrolls normally; each project arrives from the right
  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    const cards = el.querySelectorAll('[data-card]')
    if (!cards.length) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { x: 90, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ---------------- desktop ---------------- */}
      <section ref={root} className="relative hidden h-[100svh] w-full overflow-hidden bg-[#121813] text-white md:block">
        <div ref={track} className="flex h-full w-max will-change-transform">
          {items.map((p, i) => (
            <article key={p.slug} className="flex h-full w-[100vw] shrink-0 items-center justify-center">
              <div className="relative h-[74vh] w-[86vw] max-w-[1240px] bg-[#efece4] text-[#121813]">
                {/* the labels, black on the light panel */}
                <div className="t-mono absolute left-[20px] top-[18px] text-[12px] uppercase leading-[17px] tracking-[-0.01em]">
                  {p.industry}
                  <br />
                  {p.date}
                  <br />
                  {p.disciplines}
                </div>
                <div className="t-mono absolute right-[20px] top-[18px] text-[12px] tabular-nums tracking-[-0.01em]">
                  ({pad(i + 1)}/{pad(items.length)})
                </div>

                {/* the project's own views, side by side in one row, all the
                    same size, each one opening the project */}
                <div
                  className={`absolute inset-x-[34px] bottom-[62px] top-[72px] flex items-center gap-[12px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                    views(p.slug).length <= 3 ? '' : 'overflow-x-auto'
                  }`}
                >
                  {views(p.slug).map((src, vi) => (
                    <button
                      key={vi}
                      type="button"
                      onClick={() => go(`/work/${p.slug}`)}
                      aria-label={`${p.name} — view ${vi + 1}`}
                      className={`group relative overflow-hidden bg-[#e6e2d8] text-left ${
                        views(p.slug).length <= 3 ? 'h-full min-w-0 flex-1' : 'h-full shrink-0'
                      }`}
                      style={
                        views(p.slug).length <= 3
                          ? undefined
                          : { width: 'clamp(300px, 31vw, 440px)' }
                      }
                    >
                      <img
                        src={src}
                        alt=""
                        aria-hidden="true"
                        draggable="false"
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: focusFor(src) }}
                        className="absolute inset-0 h-full w-full scale-[1.18] object-cover blur-[6px] brightness-[1.2] saturate-[1.0] transition-transform duration-[1000ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.45]"
                      />
                      <span className="absolute inset-0 bg-[#f0ede4]/22" />
                      <span className="absolute inset-x-0 top-0 h-[38%] bg-[linear-gradient(180deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />
                      <span className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />
                      {vi === 0 && (
                        <>
                          <span className="t-mono pointer-events-none absolute inset-x-0 top-[12px] text-center text-[12px] uppercase tracking-[-0.01em] text-[#121813]">
                            {p.name}
                          </span>
                          <span className="t-mono pointer-events-none absolute inset-x-0 bottom-[12px] text-center text-[11px] uppercase leading-[15px] tracking-[-0.01em] text-[#121813]">
                            {p.date}
                          </span>
                        </>
                      )}
                      <span className="t-mono pointer-events-none absolute bottom-[12px] right-[10px] text-[9px] tabular-nums text-[#121813]/50">
                        {pad(vi + 1)}
                      </span>
                    </button>
                  ))}
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* the filmstrip, one frame per project */}
        <div className="absolute bottom-[18px] left-1/2 z-10 flex -translate-x-1/2 items-end gap-[8px]">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(`/work/${p.slug}`)}
              aria-label={p.name}
              data-on={i === active ? '1' : '0'}
              className={`relative block h-[46px] w-[29px] overflow-hidden transition-opacity duration-300 ${
                i === active ? 'opacity-100 ring-1 ring-white/90' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={images[p.image]}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* ---------------- mobile ---------------- */}
      <section className="w-full bg-[#121813] pb-[60px] pt-[86px] text-white md:hidden">
        <div className="t-mono flex items-baseline justify-between px-[14px] pb-[18px] text-[13px] uppercase tracking-[-0.01em] text-white/60">
          <span>{t(site.work.label)}</span>
          <span>({pad(items.length)})</span>
        </div>
        <div className="flex flex-col gap-[54px]">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              data-card
              onClick={() => go(`/work/${p.slug}`)}
              className="group block w-full px-[14px] text-left"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#e6e2d8]">
                <img
                  src={images[p.image]}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-[1.18] object-cover blur-[6px] brightness-[1.2]"
                />
                <span className="absolute inset-0 bg-[#f0ede4]/22" />
                <span className="absolute inset-x-0 top-0 h-[38%] bg-[linear-gradient(180deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />
                <span className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,rgba(240,237,228,0.95)_0%,rgba(240,237,228,0.74)_16%,rgba(240,237,228,0)_100%)]" />
                <span className="t-mono absolute inset-x-0 top-[14px] text-center text-[14px] uppercase tracking-[-0.01em] text-[#121813]">
                  {p.name}
                </span>
                <span className="t-mono absolute bottom-[14px] left-[14px] text-[10px] tabular-nums text-[#121813]/55">
                  ({pad(i + 1)})
                </span>
              </div>
              <div className="mt-[14px] flex items-end justify-between">
                <span className="t-serif text-[34px] leading-[1.05]">{p.name}</span>
                <span className="t-mono text-[11px] uppercase text-white/60">{p.date}</span>
              </div>
              <div className="t-mono mt-[6px] text-[11px] uppercase leading-[16px] tracking-[-0.01em] text-white/70">
                {p.industry}
                <br />
                {p.disciplines}
              </div>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}
