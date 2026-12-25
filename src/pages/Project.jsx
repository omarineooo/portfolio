import { useEffect, useMemo, useRef } from 'react'
import { useParams } from 'react-router-dom'
import gsap from 'gsap'
import site from '../data/site'
import { useLang } from '../lib/lang'
import { useGo } from '../components/PageMask'
import GalleryRow from '../components/GalleryRow'
import { galleries } from './workImages'

/**
 * A single project, laid out the way the reference lays it out: the name in
 * the serif at the left margin, a hairline under it, three meta columns, then
 * the work itself full bleed. It ends on the next project, so you move through
 * the set without going back to the index.
 */
export default function Project() {
  const { slug } = useParams()
  const { t } = useLang()
  const go = useGo()
  const items = site.work.items
  const index = Math.max(0, items.findIndex((p) => p.slug === slug))
  const item = items[index] || items[0]
  const next = items[(index + 1) % items.length]
  const root = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })
    tl.fromTo(
      root.current.querySelectorAll('[data-rise]'),
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07 },
    )
    return () => tl.kill()
  }, [slug])

  const meta = useMemo(
    () => [
      {
        k: 'link',
        v: item.link?.label || 'Live',
        href: item.link?.url,
        extra: item.repo ? { label: 'Repository', href: item.repo } : null,
      },
      { k: 'date', v: item.date, href: null },
      { k: 'industry', v: item.industry, href: null },
    ],
    [item],
  )

  return (
    <div ref={root} className="min-h-screen w-full bg-[#121813] pb-[90px] text-white">
      <div className="h-[36vh] md:h-[42vh]" />

      <div className="px-[14px] md:px-[30px]">
        <h1 data-rise className="t-serif text-[13vw] leading-[0.95] md:text-[4.4vw] md:leading-[1.02]">
          {item.name}
        </h1>

        <div data-rise className="mt-[18px] border-t border-white/25 pt-[14px] md:mt-[26px] md:pt-[16px]">
          <div className="grid grid-cols-1 gap-[10px] md:grid-cols-3 md:gap-[30px]">
            <div className="t-mono text-[12px] uppercase leading-[17px] tracking-[-0.01em] md:text-[14px]">
              {item.link?.url ? (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-block"
                  data-cursor="OPEN"
                >
                  {item.link.label} ↗
                </a>
              ) : null}
              {item.repo ? (
                <>
                  <br />
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline inline-block"
                    data-cursor="GITHUB"
                  >
                    Repository ↗
                  </a>
                </>
              ) : null}
              {item.status ? (
                <>
                  <br />
                  <span className="text-white/60">{item.status}</span>
                </>
              ) : null}
            </div>
            <div className="t-mono text-[12px] uppercase leading-[17px] tracking-[-0.01em] md:text-[14px]">
              {item.date}
              <br />
              {item.disciplines}
            </div>
            <div className="t-mono text-[12px] uppercase leading-[17px] tracking-[-0.01em] md:text-[14px] md:text-right">
              {item.industry}
            </div>
          </div>
        </div>
      </div>

      <div className="px-[14px] md:px-[30px]">
        <div className="mt-[34px] grid grid-cols-1 gap-[18px] md:mt-[64px] md:grid-cols-2 md:gap-[60px]">
          <p className="t-mono text-[13px] uppercase leading-[19px] tracking-[-0.01em] md:text-[15px] md:leading-[22px]">
            {item.summary}
          </p>
          <p className="t-body max-w-[62ch] text-[14px] leading-[1.55] text-white/80 md:text-[16px]">
            {item.description}
          </p>
        </div>
      </div>

      {(galleries[item.image] || []).length > 0 ? (
        <div className="mt-[34px] md:mt-[52px]">
          <GalleryRow
            items={galleries[item.image]}
            name={item.name}
            href={item.link?.url || item.repo}
          />
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => go(`/work/${next.slug}`)}
        className="group mt-[64px] block w-full border-t border-white/20 px-[14px] pt-[22px] text-left md:mt-[110px] md:px-[30px] md:pt-[26px]"
        data-cursor="NEXT"
      >
        <div className="flex items-start justify-between">
          <span className="t-mono text-[12px] uppercase tracking-[-0.01em] text-white/60 md:text-[14px]">
            {t(site.projectPage.next)}
          </span>
          <span className="t-mono text-[12px] uppercase tracking-[-0.01em] text-white/60 md:text-[14px]">
            ({String((index + 1) % items.length + 1).padStart(2, '0')}/{String(items.length).padStart(2, '0')})
          </span>
        </div>
        <div className="mt-[10px] flex items-end justify-between gap-6">
          <span className="t-serif text-[12vw] leading-[0.95] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[10px] md:text-[5.2vw]">
            {next.name}
          </span>
          <span className="t-mono pb-[10px] text-[13px] uppercase md:text-[15px]">→</span>
        </div>
      </button>
    </div>
  )
}
