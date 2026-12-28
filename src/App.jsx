import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { initSmoothScroll } from './lib/scroll'
import PageMask from './components/PageMask'
import Header from './components/Header'
import Preloader from './components/Preloader'
import Snow from './components/Snow'
import SeasonalSound from './components/SeasonalSound'
import SeasonalCursor from './components/SeasonalCursor'
import SideBadge from './components/SideBadge'
import Home from './pages/Home'

// the two inner routes are split out: a visitor who only reads the home page
// never downloads them, and a project link loads its own chunk alongside
const WorkIndex = lazy(() => import('./pages/WorkIndex'))
const Project = lazy(() => import('./pages/Project'))
const Certificates = lazy(() => import('./pages/Certificates'))

// the two inner chunks are pulled in once the first screen is up, so a click on
// a project lands on code that is already in memory and never has to wait on a
// round trip. Nothing is shown while that happens.
function useWarmRoutes() {
  useEffect(() => {
    const warm = () => {
      import('./pages/WorkIndex').catch(() => {})
      import('./pages/Project').catch(() => {})
      import('./pages/Certificates').catch(() => {})
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm, { timeout: 2500 })
      return () => window.cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(warm, 1500)
    return () => window.clearTimeout(t)
  }, [])
}

/**
 * A route chunk that fails to arrive (a dropped connection mid-deploy, a stale
 * tab after a new release) used to take the whole tree down and leave a white
 * page. This catches that and offers the one useful thing: reload.
 */
class RouteBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-[#121813] px-6 text-white">
        <div className="text-center">
          <p className="t-mono text-[12px] uppercase tracking-[0.02em] text-white/70">
            This page did not load.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="t-mono mt-[10px] border-b border-white/40 text-[12px] uppercase tracking-[0.02em] text-white"
          >
            Reload
          </button>
        </div>
      </div>
    )
  }
}

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initSmoothScroll()
  }, [])

  useWarmRoutes()

  return (
    <PageMask>
      <Preloader onDone={() => setReady(true)} />
      <Snow />
      <SeasonalSound />
      <SeasonalCursor />
      <Header />
      <SideBadge />
      <main className={ready ? '' : 'pointer-events-none'}>
        <RouteBoundary>
          <Suspense fallback={<div className="min-h-screen w-full bg-[#121813]" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<WorkIndex />} />
              <Route path="/work/:slug" element={<Project />} />
              <Route path="/certificates" element={<Certificates />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </RouteBoundary>
      </main>
    </PageMask>
  )
}
