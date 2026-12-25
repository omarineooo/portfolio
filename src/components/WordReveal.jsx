import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from '../lib/scroll'

/**
 * Headline whose words lift in one after another as the block scrolls in.
 * Words stay inline (not inline-block) so the justified line breaking is the
 * browser's own: inline-block words make Chrome overrun the measure.
 */
export default function WordReveal({ text, className = '', start = 'top 82%', end = 'bottom 55%' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll('[data-word]')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.12, top: '6px' },
        {
          opacity: 1,
          top: '0px',
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.02,
          scrollTrigger: { trigger: el, start, end, scrub: 0.6 },
        },
      )
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [text, start, end])

  const parts = text.split(/\s+/)
  return (
    <p ref={ref} className={className}>
      {parts.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span data-word style={{ position: 'relative' }}>
            {w}
          </span>
          {i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}
