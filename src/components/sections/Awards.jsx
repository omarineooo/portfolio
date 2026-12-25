import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import site from '../../data/site'
import { useLang } from '../../lib/lang'
import { ScrollTrigger } from '../../lib/scroll'

/**
 * Awards, drawn the way the reference draws them: not a list but a technical
 * chart. The title is split across the width with a hairline running between
 * the two halves, the copy sits above, and the record is plotted inside a
 * pale panel - each entry a marked line with its coordinates in the margin.
 * The pens draw the rules in as the section comes up.
 */
export default function Awards() {
  const { t } = useLang()
  const root = useRef(null)
  const rows = site.awards.items
  const certs = site.certificates.items

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-rule]'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.inOut',
          stagger: 0.08,
          transformOrigin: 'left center',
          scrollTrigger: { trigger: el, start: 'top 72%' },
        },
      )
      gsap.fromTo(
        el.querySelectorAll('[data-mark]'),
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.06,
          delay: 0.35,
          scrollTrigger: { trigger: el, start: 'top 72%' },
        },
      )
      gsap.fromTo(
        el.querySelectorAll('[data-line]'),
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 72%' },
        },
      )
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <section ref={root} id="awards" className="relative w-full bg-[#121813] pb-[80px] pt-[110px] text-white md:pb-[130px] md:pt-[170px]">
      {/* the title, split left and right with the hairline between */}
      <div className="flex items-center px-[14px] md:px-[30px]">
        <span data-line className="t-mono shrink-0 text-[15px] uppercase tracking-[-0.01em] md:text-[19px]">
          {t(site.awards.labelA)}
        </span>
        <span className="relative mx-[14px] h-px flex-1 bg-white/35 md:mx-[26px]">
          <span data-rule className="absolute inset-0 block bg-white/35" />
        </span>
        <span data-line className="t-mono shrink-0 text-[15px] uppercase tracking-[-0.01em] md:text-[19px]">
          {t(site.awards.labelB)}
        </span>
      </div>

      <p
        data-line
        className="t-mono mx-auto mt-[30px] max-w-[620px] px-[14px] text-center text-[12px] uppercase leading-[18px] tracking-[-0.01em] text-white/70 md:mt-[44px] md:text-[14px] md:leading-[21px]"
      >
        {t(site.awards.headline)}
      </p>

      {/* the plotted record */}
      <div className="mt-[34px] px-[14px] md:mt-[56px] md:px-[30px]">
        <div className="relative mx-auto w-full max-w-[1100px] border border-white/15 bg-[#f2f2ef] text-[#121813]">
          {/* chart head */}
          <div className="flex items-center justify-between border-b border-[#121813]/15 px-[12px] py-[8px] md:px-[18px] md:py-[10px]">
            <span className="t-mono text-[9px] uppercase tracking-[0.02em] md:text-[11px]">
              X 001&nbsp;&nbsp;Y 0128&nbsp;&nbsp;—&nbsp;&nbsp;{site.awards.panel.title}
            </span>
            <span className="t-mono hidden text-[9px] uppercase tracking-[0.02em] md:block md:text-[11px]">
              {t(site.awards.panel.tag)}
            </span>
          </div>

          {/* awards */}
          <div className="px-[12px] pt-[14px] md:px-[18px] md:pt-[18px]">
            <div className="t-mono flex items-center justify-between pb-[8px] text-[9px] uppercase tracking-[0.04em] text-[#121813]/55 md:text-[11px]">
              <span>Awards</span>
              <span>{pad(rows.length)} entries</span>
            </div>
            {rows.map((a, i) => (
              <div key={a.name} className="relative">
                <div className="relative h-px w-full bg-[#121813]/20">
                  <span data-rule className="absolute inset-0 block bg-[#121813]/35" />
                  <span
                    data-mark
                    className="absolute -top-[3px] block h-[7px] w-[7px] bg-[#121813]"
                    style={{ left: `${12 + ((i * 31) % 60)}%` }}
                  />
                </div>
                <div className="flex items-start justify-between gap-4 py-[9px] md:py-[11px]">
                  <div className="flex min-w-0 items-start gap-[10px] md:gap-[18px]">
                    <span className="t-mono shrink-0 pt-[2px] text-[9px] tabular-nums text-[#121813]/50 md:text-[11px]">
                      {pad(i + 1)}
                    </span>
                    <span className="t-mono text-[11px] uppercase leading-[15px] tracking-[-0.01em] md:text-[15px] md:leading-[19px]">
                      {a.name}
                    </span>
                  </div>
                  <span className="t-mono shrink-0 text-[9px] uppercase tabular-nums text-[#121813]/60 md:text-[11px]">
                    {a.count}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* certificates, same chart */}
          <div className="mt-[18px] px-[12px] pb-[18px] md:mt-[26px] md:px-[18px] md:pb-[24px]">
            <div className="t-mono flex items-center justify-between border-t border-[#121813]/15 pb-[8px] pt-[12px] text-[9px] uppercase tracking-[0.04em] text-[#121813]/55 md:text-[11px]">
              <span>{site.certificates.label}</span>
              <span>{site.certificates.issuer}</span>
            </div>
            {certs.map((c, i) => (
              <div key={c.name} className="relative">
                <div className="relative h-px w-full bg-[#121813]/15">
                  <span data-rule className="absolute inset-0 block bg-[#121813]/25" />
                  <span
                    data-mark
                    className="absolute -top-[2px] block h-[5px] w-[5px] border border-[#121813]"
                    style={{ left: `${8 + ((i * 23) % 70)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-4 py-[7px] md:py-[9px]">
                  <span className="t-mono text-[10px] uppercase leading-[14px] tracking-[-0.01em] md:text-[13px] md:leading-[17px]">
                    {c.name}
                  </span>
                  <span className="t-mono shrink-0 text-[9px] uppercase tabular-nums text-[#121813]/60 md:text-[11px]">
                    {c.hours} · {c.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* the notes, in the margin under the chart */}
      <div className="mx-auto mt-[22px] flex max-w-[1100px] flex-col gap-[6px] px-[14px] md:mt-[30px] md:px-[30px]">
        {site.awards.notes.map((n) => (
          <p key={n} className="t-mono text-[9px] uppercase leading-[14px] tracking-[0.01em] text-white/40 md:text-[11px]">
            {n}
          </p>
        ))}
      </div>
    </section>
  )
}
