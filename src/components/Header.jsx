import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import site from '../data/site'
import { useLang } from '../lib/lang'
import { useGo } from './PageMask'

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function useInk(pathname) {
  // what the labels are actually sitting on, so the scrim can fade content
  // into the surface behind it instead of into a guessed colour
  const [ink, setInk] = useState('249,249,249')
  useEffect(() => {
    const read = (c) => {
      const m = /rgba?\(([^)]+)\)/.exec(c || '')
      if (!m) return null
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
      if (p.length < 3 || p.some((n) => Number.isNaN(n))) return null
      const a = p.length > 3 ? p[3] : 1
      return a >= 0.5 ? `${p[0]},${p[1]},${p[2]}` : null
    }
    const measure = () => {
      // the surface the labels sit on: the innermost band that spans the page
      // and reaches the top edge of the viewport
      const y = 6
      const w = window.innerWidth
      let found = null
      const nodes = document.querySelectorAll('section, main, main > div, main > div > div, #root > div')
      for (const el of nodes) {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y && r.width >= w * 0.5) {
          const c = read(getComputedStyle(el).backgroundColor)
          if (c) found = c
        }
      }
      setInk(found || '249,249,249')
    }
    // the scroll is smooth, so the surface under the labels is sampled as it
    // moves, then once more after it settles
    let settle = 0
    const onScroll = () => {
      measure()
      clearTimeout(settle)
      settle = setTimeout(measure, 140)
    }
    measure()
    const boots = [260, 700, 1400].map((d) => setTimeout(measure, d))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      clearTimeout(settle)
      boots.forEach(clearTimeout)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])
  return ink
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const p = (n) => String(n).padStart(2, '0')
  return `${DAYS[now.getDay()]}${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`
}

function Slide({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="t-mono group relative block h-[16px] overflow-hidden uppercase leading-[16px]">
      <span className="block transition-transform duration-[550ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span className="absolute inset-0 block translate-y-full transition-transform duration-[550ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">
        {children}
      </span>
    </button>
  )
}

export default function Header() {
  const { t } = useLang()
  const go = useGo()
  const clock = useClock()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const scrolled = useScrolled()
  const ink = useInk(pathname)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* the scrim: once the page moves, whatever passes under the labels is
          dimmed to the page's own ink so the two never sit on top of each
          other. At rest it is invisible, so the first screen stays untouched. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[92px] transition-opacity duration-300 ease-out ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(${ink},1) 0%, rgba(${ink},0.99) 50%, rgba(${ink},0.95) 64%, rgba(${ink},0.66) 78%, rgba(${ink},0) 100%)`,
        }}
      />
      <div className="pointer-events-auto relative flex items-start justify-between px-[14px] pt-[16px] text-[13px] text-white mix-blend-difference md:px-[30px] md:pt-[19px] md:text-[15px]">
        <div className="t-mono flex items-center gap-[10px] uppercase tracking-[-0.01em]">
          <button type="button" onClick={() => go('/')} className="t-mono uppercase hover:opacity-60">
            REC
          </button>
          {isHome ? (
            <span className="tabular-nums">{clock}</span>
          ) : (
            <Slide onClick={() => go('/')}>{t(site.nav.backHome)}</Slide>
          )}
        </div>

        <button
          type="button"
          onClick={() => go('/')}
          className="t-mono hidden uppercase tracking-[-0.01em] hover:opacity-60 md:block"
        >
          ©{String(site.meta.name.en || 'OMAR').toUpperCase()}
        </button>

        <nav className="t-mono flex items-center gap-[11px] uppercase tracking-[-0.01em] md:gap-[34px]">
          <Slide onClick={() => go('/work')}>{t(site.nav.work)}</Slide>
          <Slide onClick={() => go('/certificates')}>{t(site.nav.certificates)}</Slide>
          <Slide onClick={() => go('/#contact')}>{t(site.nav.contact)}</Slide>
        </nav>
      </div>
    </header>
  )
}
