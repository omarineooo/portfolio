import { useCallback, useEffect, useRef, useState } from 'react'
import site from '../data/site'
import { inSeason } from './Snow'
import carol from '../assets/audio/wish-you-merry-christmas.mp3'

/**
 * The season's carol: the public-domain tune, arranged for this site (see
 * tools/make-music.py), looping quietly under everything while the snow falls.
 *
 * It tries to start on its own the moment the page loads. Where the browser
 * refuses sound before a gesture — which is most of them — the first thing the
 * visitor does, a scroll, a move, a tap or a key, starts it instead, so in
 * practice it comes in as soon as they touch the page. A small mono chip in the
 * corner stops it, and that choice is remembered.
 *
 * Same window as the snow: outside it there is no audio element, no listeners
 * and no chip.
 */

const KEY = 'om-sound'

export default function SeasonalSound() {
  const music = site.seasonal?.music
  const active = inSeason(site.seasonal?.snow) && music?.on !== false
  const target = music?.volume ?? 0.42
  const audio = useRef(null)
  const mutedRef = useRef(false)
  const [muted, setMuted] = useState(false)
  const [playing, setPlaying] = useState(false)

  // remembered choice, read once on the client
  useEffect(() => {
    try {
      const off = window.localStorage.getItem(KEY) === 'off'
      mutedRef.current = off
      setMuted(off)
    } catch (e) {
      /* private mode: sound stays on */
    }
  }, [])

  useEffect(() => {
    if (!active) return undefined

    const el = new Audio(carol)
    el.loop = true
    el.preload = 'auto'
    el.volume = 0
    audio.current = el

    let faded = 0
    const fadeIn = () => {
      window.clearInterval(faded)
      faded = window.setInterval(() => {
        const v = Math.min(target, el.volume + target / 18)
        el.volume = v
        if (v >= target) window.clearInterval(faded)
      }, 90)
    }

    const tryPlay = () => {
      if (mutedRef.current) return
      const p = el.play()
      if (p && p.catch) p.catch(() => {})
    }

    const onPlay = () => {
      setPlaying(true)
      fadeIn()
    }
    const onPause = () => setPlaying(false)
    el.addEventListener('playing', onPlay)
    el.addEventListener('pause', onPause)

    // 1. straight away, for the browsers that allow it
    tryPlay()

    // 2. otherwise the first thing the visitor does
    const events = ['pointerdown', 'pointermove', 'wheel', 'scroll', 'keydown', 'touchstart', 'click']
    const onFirst = () => {
      tryPlay()
      if (!el.paused) events.forEach((e) => window.removeEventListener(e, onFirst))
    }
    events.forEach((e) => window.addEventListener(e, onFirst, { passive: true }))

    // 3. and again whenever the tab comes back, if it was cut off
    const onVisible = () => {
      if (document.hidden) el.pause()
      else if (!el.paused || !mutedRef.current) tryPlay()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      window.clearInterval(faded)
      events.forEach((e) => window.removeEventListener(e, onFirst))
      document.removeEventListener('visibilitychange', onVisible)
      el.removeEventListener('playing', onPlay)
      el.removeEventListener('pause', onPause)
      el.pause()
      el.src = ''
      audio.current = null
      setPlaying(false)
    }
  }, [active, target])

  const toggle = useCallback(() => {
    const next = !mutedRef.current
    mutedRef.current = next
    setMuted(next)
    try {
      window.localStorage.setItem(KEY, next ? 'off' : 'on')
    } catch (e) {
      /* nothing to remember */
    }
    const el = audio.current
    if (!el) return
    if (next) {
      el.pause()
    } else {
      el.volume = 0
      const p = el.play()
      if (p && p.catch) p.catch(() => {})
    }
  }, [])

  if (!active) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={muted ? 'Turn the carol on' : 'Turn the carol off'}
      className="sound-chip fixed bottom-[16px] left-[14px] z-[70] flex items-center gap-[7px] border border-white/50 bg-transparent px-[8px] py-[5px] text-white md:bottom-[22px] md:left-[30px] md:gap-[9px] md:px-[10px] md:py-[6px]"
    >
      <span className={`sound-bars ${playing ? 'is-on' : ''}`} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="t-mono text-[9px] uppercase leading-none tracking-[0.08em] md:text-[10px]">
        {muted ? 'Sound off' : 'Sound on'}
      </span>
    </button>
  )
}
