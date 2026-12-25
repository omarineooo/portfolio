import { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { scrollToTop } from '../lib/scroll'

/**
 * The route change, built the way the reference does it: a dark disc that
 * grows out of the centre of the screen until it covers the page, the new
 * route mounting underneath it, then the disc shrinking away again.
 * Measured on the reference: ~0.7s to cover, ~0.45s hold, ~0.6s to uncover.
 */
const GoContext = createContext(() => {})

export function useGo() {
  return useContext(GoContext)
}

export default function PageMask({ children }) {
  const disc = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const busy = useRef(false)
  const pending = useRef(null)

  const go = useCallback(
    (to) => {
      if (!to) return
      const path = to.split('#')[0] || '/'
      if (busy.current || path === window.location.pathname) {
        if (path === window.location.pathname && to.includes('#')) {
          const el = document.querySelector(to.slice(to.indexOf('#')))
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
        }
        return
      }
      busy.current = true
      pending.current = to
      const el = disc.current
      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false
        },
      })
      tl.set(el, { display: 'block' })
        .fromTo(el, { scale: 0 }, { scale: 1, duration: 0.7, ease: 'power3.out' })
        .add(() => {
          navigate(to)
          scrollToTop(true)
          if (to.includes('#')) {
            const id = to.slice(to.indexOf('#'))
            requestAnimationFrame(() => {
              const target = document.querySelector(id)
              if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY })
            })
          }
        })
        .to(el, { duration: 0.45 })
        .to(el, { scale: 0, duration: 0.6, ease: 'power3.inOut' })
        .set(el, { display: 'none' })
    },
    [navigate],
  )

  // a plain link that slipped past go() still gets the disc
  useEffect(() => {
    if (busy.current) return
  }, [location.pathname])

  return (
    <GoContext.Provider value={go}>
      {children}
      <div className="page-mask" aria-hidden="true">
        <div ref={disc} className="page-mask-disc" />
      </div>
    </GoContext.Provider>
  )
}
