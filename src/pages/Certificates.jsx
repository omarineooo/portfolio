import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import site from '../data/site'
import { useLang } from '../lib/lang'
import Lightbox from '../components/Lightbox'
import { award, certificates, photos } from '../data/certificates'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Certificates and photos. The award gets its own block at the top - it is a
 * competition result, not a course - then the course certificates as a row of
 * cards, then the photos. Every image opens full size.
 */
export default function Certificates() {
  const { t } = useLang()
  const root = useRef(null)
  const [open, setOpen] = useState(-1)

  // the viewer steps through the award and the courses as one set
  const items = useMemo(() => (award ? [award, ...certificates] : [...certificates]), [])
  const awardIndex = award ? 0 : -1
  const courseOffset = award ? 1 : 0

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })
    tl.fromTo(
      root.current.querySelectorAll('[data-rise]'),
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06 },
    )
    return () => tl.kill()
  }, [])

  return (
    <div ref={root} className="min-h-screen w-full bg-[#121813] pb-[80px] text-white md:pb-[110px]">
      <div className="h-[22vh] md:h-[26vh]" />

      <div className="px-[14px] md:px-[30px]">
        <div className="t-mono flex items-baseline justify-between text-[11px] uppercase tracking-[0.01em] text-white/55 md:text-[14px]">
          <span>{t(site.certificatesPage.label)}</span>
          <span className="tabular-nums">({pad(items.length)})</span>
        </div>

        <h1
          data-rise
          className="t-serif mt-[10px] text-[13vw] leading-[0.95] md:mt-[14px] md:text-[4.4vw] md:leading-[1.02]"
        >
          {t(site.certificatesPage.title)}
        </h1>
      </div>

      {/* the award: one cream panel, centred at about half the width, the scan
          inside it with the words split above and below */}
      {award ? (
        <div className="mt-[26px] px-[14px] md:mt-[44px] md:px-[30px]">
          <div className="mx-auto w-full md:w-2/3 md:max-w-[720px] lg:w-1/2">
            <button
              type="button"
              data-rise
              onClick={() => setOpen(awardIndex)}
              aria-label={`${award.title} — open`}
              className="group block w-full bg-[#efece4] p-[10px] text-left text-[#121813] md:p-[20px]"
            >
              {/* above the image */}
              <div className="t-mono flex items-baseline justify-between text-[10px] uppercase tracking-[0.04em] text-[#121813]/50 md:text-[12px]">
                <span>{t(site.certificatesPage.awardLabel)}</span>
                <span className="tabular-nums">
                  ({pad(awardIndex + 1)}/{pad(items.length)})
                </span>
              </div>

              <div className="t-serif mt-[9px] text-[23px] leading-[1.06] md:mt-[11px] md:text-[28px] md:leading-[1.05]">
                {award.title}
              </div>

              {/* the scan, inside the panel */}
              <div className="relative mt-[11px] aspect-[1287/910] w-full overflow-hidden bg-[#e6e2d8] md:mt-[16px]">
                <img
                  src={award.image}
                  alt={award.title}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.02]"
                />
              </div>

              {/* below the image */}
              <div className="mt-[10px] flex flex-wrap items-end justify-between gap-x-[14px] gap-y-[6px] border-t border-[#121813]/25 pt-[8px] md:mt-[14px] md:pt-[9px]">
                <div className="t-mono text-[11px] uppercase leading-[16px] tracking-[-0.01em] md:text-[12px]">
                  {award.issuer}
                  <br />
                  {award.date}
                </div>
                {award.note ? (
                  <div className="t-mono text-[11px] uppercase tracking-[0.02em] md:text-[12px]">
                    {award.note}
                  </div>
                ) : null}
              </div>
            </button>
          </div>
        </div>
      ) : null}

      {/* the courses */}
      {certificates.length ? (
        <div className="mt-[34px] px-[14px] md:mt-[54px] md:px-[30px]">
          <div className="t-mono flex items-baseline justify-between border-b border-white/25 pb-[9px] text-[11px] uppercase tracking-[0.01em] text-white/55 md:text-[14px]">
            <span>{t(site.certificatesPage.coursesLabel)}</span>
            <span className="tabular-nums">({pad(certificates.length)})</span>
          </div>

          <div className="mt-[14px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 md:grid-cols-4 md:gap-[18px]">
            {certificates.map((c, i) => (
              <button
                key={c.image}
                type="button"
                data-rise
                onClick={() => setOpen(i + courseOffset)}
                aria-label={`${c.title} — open`}
                className="group block text-left"
              >
                <div className="relative aspect-[1287/910] w-full overflow-hidden bg-[#efece4]">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-[10px] border-t border-white/25 pt-[9px]">
                  <div className="t-mono text-[12px] uppercase leading-[17px] tracking-[-0.01em] md:text-[13px]">
                    {c.title}
                  </div>
                  <div className="t-mono mt-[4px] text-[11px] uppercase leading-[16px] tracking-[-0.01em] text-white/55 md:text-[12px]">
                    {c.issuer}
                    <br />
                    {c.date}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* the photos */}
      <div className="mt-[46px] px-[14px] md:mt-[84px] md:px-[30px]">
        <div className="t-mono flex items-baseline justify-between border-b border-white/25 pb-[9px] text-[11px] uppercase tracking-[0.01em] text-white/55 md:text-[14px]">
          <span>{t(site.certificatesPage.photosLabel)}</span>
          <span className="tabular-nums">({pad(photos.length)})</span>
        </div>

        {photos.length ? (
          <div className="mt-[14px] grid grid-cols-2 gap-[10px] md:grid-cols-4 md:gap-[14px]">
            {photos.map((src, i) => (
              <div key={src} className="relative aspect-[4/5] overflow-hidden bg-[#e6e2d8]">
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <p
            data-rise
            className="t-mono mt-[14px] max-w-[52ch] text-[11px] uppercase leading-[17px] tracking-[-0.01em] text-white/40 md:text-[13px]"
          >
            {t(site.certificatesPage.photosEmpty)}
          </p>
        )}
      </div>

      {open >= 0 ? (
        <Lightbox items={items} index={open} onClose={() => setOpen(-1)} onIndex={setOpen} />
      ) : null}
    </div>
  )
}
