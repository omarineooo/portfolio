import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLang } from '../lib/lang'
import site from '../data/site'
import introUrl from '../assets/intro.mp4'

/**
 * Entry sequence, built to the reference's `.loading` block: a small film
 * panel (300x158) centred on the paper, one mono message line under it cycling
 * through the loader lines, then the whole stage wipes up into the hero.
 * Plays once per browser session; a returning visitor goes straight in.
 */
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const [hidden, setHidden] = useState(false)
  const [line, setLine] = useState(0)
  const { t } = useLang()

  useEffect(() => {
    let seen = false
    try {
      seen = window.sessionStorage.getItem('intro-seen') === '1'
    } catch {
      seen = false
    }
    if (seen) {
      setHidden(true)
      onDone?.()
      return
    }
    try {
      window.sessionStorage.setItem('intro-seen', '1')
    } catch {
      /* private mode, no storage: the intro simply plays again */
    }

    const lines = site.loader.lines.length
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true)
        onDone?.()
      },
    })

    // the film panel opens from a hairline
    tl.fromTo(
      '.ld-panel',
      { scaleY: 0, opacity: 0 },
      { scaleY: 1, opacity: 1, duration: 0.85, ease: 'power3.out' },
      0,
    )
      .fromTo('.ld-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: 'power3.out' }, 0)
      .fromTo('.ld-film', { scale: 1.15 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, 0)

    // the message line swaps in place, one line at a time
    for (let i = 1; i < lines; i += 1) {
      tl.add(() => setLine(i), 0.55 + i * 0.55)
    }

    // out: text and film fade, then the stage lifts
    tl.to('.ld-fade', { opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.55 + lines * 0.55)
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 0.75 + lines * 0.55)

    return () => tl.kill()
  }, [onDone])

  if (hidden) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden bg-paper text-ink">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[30px] px-6">
        <div className="ld-fade flex flex-col items-center gap-[30px]">
          <div className="ld-panel relative h-[158px] w-[300px] overflow-hidden bg-ink/90 origin-center">
            <video
              className="ld-film absolute inset-0 h-full w-full object-cover opacity-90"
              src={introUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 bg-ink/15" aria-hidden="true" />
          </div>
          <div className="h-[16px] w-full overflow-hidden text-center">
            <span
              key={line}
              className="t-mono block text-[11px] uppercase leading-[16px] tracking-[0.02em] md:text-[14px]"
            >
              {t(site.loader.lines[line])}
            </span>
          </div>
        </div>
      </div>
      <div className="ld-rule absolute inset-x-0 top-0 h-[1px] origin-left bg-ink/15" aria-hidden="true" />
    </div>
  )
}
