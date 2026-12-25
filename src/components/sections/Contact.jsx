import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../../lib/lang'
import { ScrollTrigger } from '../../lib/scroll'
import site from '../../data/site'
import WordReveal from '../WordReveal'
import ContactCube from '../three/ContactCube'

export default function Contact() {
  const { t, lang } = useLang()
  const section = useRef(null)
  const progress = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(
        { v: 0 },
        {
          v: 1,
          ease: 'none',
          onUpdate() {
            progress.current = this.targets()[0].v
          },
          scrollTrigger: {
            trigger: section.current,
            start: 'top 62%',
            end: 'bottom bottom',
            scrub: 0.4,
          },
        },
      )
    }, section)
    return () => ctx.revert()
  }, [lang])

  const email = t(site.contact.email)

  return (
    <section
      ref={section}
      id="contact"
      className="relative z-10 overflow-hidden bg-paper pb-10 pt-[9vh] text-ink md:pb-6 md:pt-[8vh]"
    >
<div className="relative z-10 px-5 md:px-[30px]">
        <WordReveal
          text={t(site.contact.headline)}
          className="headline mx-auto max-w-[1380px] text-[21px] leading-[1.28] md:text-[42px] md:leading-[1.0]"
          start="top 90%"
          end="top 35%"
        />

        <div className="relative mx-auto mt-4 h-[220px] w-full max-w-[560px] md:mt-0 md:h-[330px]">
          <ContactCube progress={progress} />
        </div>

        {email ? (
          <div className="mt-2 text-center md:mt-0">
            <a
              href={`mailto:${email}`}
              data-cursor="EMAIL"
              className="t-serif link-underline text-[18px] leading-[1.3] md:text-[26px]"
            >
              {email}
            </a>
          </div>
        ) : null}

        <div className="mx-auto mt-6 flex max-w-[900px] flex-col items-center gap-[2px] text-center md:mt-8">
          {site.contact.rows.map((row, i) => (
            <div key={i} className="flex flex-wrap items-baseline justify-center gap-x-3">
              <span className="t-serif text-[13px] italic text-ink/80 md:text-[15px]">
                {t(row.label)}
              </span>
              {row.href ? (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline t-body text-[11px] uppercase tracking-[0.02em] md:text-[14px]"
                  dir={row.latin ? 'ltr' : undefined}
                >
                  {t(row.value)}
                </a>
              ) : (
                <span className="t-body text-[11px] uppercase tracking-[0.02em] md:text-[14px]">
                  {t(row.value)}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 text-center md:mt-5">
          <span className="t-serif text-[12px] text-ink/80 md:text-[15px]">
            {t(site.contact.copyright)}
          </span>
        </div>
      </div>
    </section>
  )
}
